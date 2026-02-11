"use client";

import { useAuth } from "@/app/components/providers/auth-provider";

/**
 * Hook to get the current authenticated user.
 * Thin wrapper around useAuth for convenience.
 */
export function useCurrentUser() {
  const { user, accessToken, isLoading, isAuthenticated } = useAuth();

  return {
    user,
    accessToken,
    isLoading,
    isAuthenticated,
  };
}
