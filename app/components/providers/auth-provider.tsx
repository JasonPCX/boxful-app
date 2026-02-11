"use client";

import React, { createContext, useCallback, useContext } from "react";
import {
  useQuery,
  useQueryClient,
  type UseQueryResult,
} from "@tanstack/react-query";
import type { User } from "@/app/lib/api";

interface AuthData {
  user: User | null;
  accessToken: string | null;
}

interface AuthContextValue {
  user: User | null;
  accessToken: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  /** Refresh auth state from the server (call after login/register) */
  refresh: () => Promise<void>;
  /** Clear auth state locally (call after logout) */
  clear: () => void;
}

const AUTH_QUERY_KEY = ["auth", "me"] as const;

async function fetchAuthMe(): Promise<AuthData> {
  const res = await fetch("/api/auth/me");
  if (res.ok) {
    return res.json();
  }
  return { user: null, accessToken: null };
}

const AuthContext = createContext<AuthContextValue | null>(null);

/**
 * Provider that fetches current user from /api/auth/me via TanStack Query
 * and exposes auth state to the entire app.
 */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient();

  const query: UseQueryResult<AuthData> = useQuery({
    queryKey: AUTH_QUERY_KEY,
    queryFn: fetchAuthMe,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: false,
  });

  const user = query.data?.user ?? null;
  const accessToken = query.data?.accessToken ?? null;

  const refresh = useCallback(async () => {
    await queryClient.invalidateQueries({ queryKey: AUTH_QUERY_KEY });
  }, [queryClient]);

  const clear = useCallback(() => {
    queryClient.setQueryData(AUTH_QUERY_KEY, {
      user: null,
      accessToken: null,
    });
  }, [queryClient]);

  const value: AuthContextValue = {
    user,
    accessToken,
    isLoading: query.isLoading,
    isAuthenticated: !!user,
    refresh,
    clear,
  };

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

/**
 * Hook to access auth context.
 * Must be used within an <AuthProvider>.
 */
export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an <AuthProvider>");
  }
  return context;
}
