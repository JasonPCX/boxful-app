import axios, {
  type AxiosError,
  type AxiosRequestConfig,
  type AxiosResponse,
} from "axios";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

const isDev = process.env.NODE_ENV === "development";

/**
 * Creates an API service instance with optional authentication
 */
function createApiService(accessToken?: string | null) {
  const axiosInstance = axios.create({
    baseURL: API_BASE_URL,
    headers: {
      "Content-Type": "application/json",
      ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
    },
  });

  axiosInstance.interceptors.response.use(
    (response: AxiosResponse) => response,
    (error: AxiosError) => {
      if (error.response) {
        console.error("Server responded with an error status code");
        if (isDev) {
          console.error("Response data: ", error.response.data);
          console.error("Response status: ", error.response.status);
        }
      } else if (error.request) {
        console.error("Response was not received: ", error.request);
      } else {
        console.error("Error while setting up the request: ", error.message);
      }
      throw error;
    }
  );

  return {
    async get<T>(
      url: string,
      config?: AxiosRequestConfig
    ): Promise<AxiosResponse<T>> {
      return await axiosInstance.get<T>(url, config);
    },

    async post<TData, TResponse>(
      url: string,
      data: TData,
      config?: AxiosRequestConfig
    ): Promise<AxiosResponse<TResponse>> {
      return await axiosInstance.post<TResponse>(url, data, config);
    },

    async put<T>(
      url: string,
      data: T,
      config?: AxiosRequestConfig
    ): Promise<AxiosResponse<T>> {
      return await axiosInstance.put<T>(url, data, config);
    },

    async patch<TData, TResponse = TData>(
      url: string,
      data: TData,
      config?: AxiosRequestConfig
    ): Promise<AxiosResponse<TResponse>> {
      return await axiosInstance.patch<TResponse>(url, data, config);
    },

    async delete<T = void>(
      url: string,
      config?: AxiosRequestConfig
    ): Promise<AxiosResponse<T>> {
      return await axiosInstance.delete<T>(url, config);
    },
  };
}

// Public API client (no auth required)
export const publicApi = createApiService();

// Factory to create authenticated API client
export const createAuthenticatedApi = (accessToken: string) =>
  createApiService(accessToken);

export type ApiService = ReturnType<typeof createApiService>;
