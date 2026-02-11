import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { App } from "antd";
import { loginAction, registerAction, logoutAction } from "@/app/lib/auth";
import { useAuth } from "@/app/components/providers/auth-provider";
import type { RegisterRequest } from "@/app/lib/api";

/**
 * Hook for login mutation
 */
export function useLogin() {
  const router = useRouter();
  const { message } = App.useApp();
  const { refresh } = useAuth();

  return useMutation({
    mutationFn: async ({
      email,
      password,
    }: {
      email: string;
      password: string;
    }) => {
      const result = await loginAction(email, password);
      if (!result.success) {
        throw new Error(result.error || "Error al iniciar sesión");
      }
      return result;
    },
    onSuccess: async () => {
      message.success("¡Bienvenido!");
      await refresh();
      router.push("/orders/new");
      router.refresh();
    },
    onError: (error: Error) => {
      message.error(error.message);
    },
  });
}

/**
 * Hook for register mutation
 */
export function useRegister() {
  const router = useRouter();
  const { message } = App.useApp();
  const { refresh } = useAuth();

  return useMutation({
    mutationFn: async (userData: RegisterRequest) => {
      const result = await registerAction(userData);
      if (!result.success) {
        throw new Error(result.error || "Error al crear la cuenta");
      }
      return result;
    },
    onSuccess: async () => {
      message.success("¡Cuenta creada exitosamente!");
      await refresh();
      router.push("/orders/new");
      router.refresh();
    },
    onError: (error: Error) => {
      message.error(error.message);
    },
  });
}

/**
 * Hook for logout mutation
 */
export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { message } = App.useApp();
  const { clear } = useAuth();

  return useMutation({
    mutationFn: async () => {
      await logoutAction();
    },
    onSuccess: () => {
      queryClient.clear();
      clear();
      message.success("Sesión cerrada");
      router.push("/login");
      router.refresh();
    },
    onError: () => {
      message.error("Error al cerrar sesión");
    },
  });
}
