import { useMemo, useRef, useEffect } from "react";
import axios, { type AxiosRequestConfig, type AxiosResponse, type AxiosError } from "axios";
import { useAuth } from "@/app/components/providers/auth-provider";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export interface ApiService {
  get<T>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>>;
  post<TData, TResponse>(url: string, data: TData, config?: AxiosRequestConfig): Promise<AxiosResponse<TResponse>>;
  put<T>(url: string, data: T, config?: AxiosRequestConfig): Promise<AxiosResponse<T>>;
  patch<TData, TResponse>(url: string, data: TData, config?: AxiosRequestConfig): Promise<AxiosResponse<TResponse>>;
  delete<T>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>>;
}

export interface UseApiClientResult {
  api: ApiService;
  isReady: boolean;
  isAuthenticated: boolean;
}

/**
 * Hook to get an authenticated API client
 * Uses a ref to always read the latest token at request time,
 * avoiding stale closures from useMemo.
 */
export function useApiClient(): UseApiClientResult {
  const { accessToken, isLoading, isAuthenticated } = useAuth();

  // Use a ref so the token is always fresh at request time
  const tokenRef = useRef(accessToken);
  useEffect(() => {
    tokenRef.current = accessToken;
  }, [accessToken]);

  // Create API methods — stable reference, always reads latest token from ref
  const api = useMemo<ApiService>(() => {
    const makeRequest = async <T>(
      method: "get" | "post" | "put" | "patch" | "delete",
      url: string,
      data?: unknown,
      config?: AxiosRequestConfig
    ): Promise<AxiosResponse<T>> => {
      const currentToken = tokenRef.current;
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };

      if (currentToken) {
        headers["Authorization"] = `Bearer ${currentToken}`;
      }

      try {
        const response = await axios({
          method,
          url: `${API_BASE_URL}${url}`,
          data,
          headers,
          ...config,
        });
        return response;
      } catch (error) {
        const axiosError = error as AxiosError;
        if (axiosError.response) {
          console.error(`API ${method.toUpperCase()} ${url} failed:`, axiosError.response.status);
          console.error("Response data:", axiosError.response.data);
        }
        throw error;
      }
    };

    return {
      get: <T>(url: string, config?: AxiosRequestConfig) =>
        makeRequest<T>("get", url, undefined, config),
      post: <TData, TResponse>(url: string, data: TData, config?: AxiosRequestConfig) =>
        makeRequest<TResponse>("post", url, data, config),
      put: <T>(url: string, data: T, config?: AxiosRequestConfig) =>
        makeRequest<T>("put", url, data, config),
      patch: <TData, TResponse>(url: string, data: TData, config?: AxiosRequestConfig) =>
        makeRequest<TResponse>("patch", url, data, config),
      delete: <T>(url: string, config?: AxiosRequestConfig) =>
        makeRequest<T>("delete", url, undefined, config),
    };
  // Stable reference — reads token from ref, not from closure
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    api,
    isReady: !isLoading,
    isAuthenticated,
  };
}
