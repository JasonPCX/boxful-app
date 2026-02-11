import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { App } from "antd";
import { useApiClient } from "./use-api-client";
import type {
  Order,
  CreateOrderRequest,
  UpdateOrderRequest,
  OrdersFilterParams,
} from "@/app/lib/api";
import type { AxiosError } from "axios";

/** Query key factory for orders */
const ordersKeys = {
  all: ["orders"] as const,
  lists: () => [...ordersKeys.all, "list"] as const,
  list: (filters: OrdersFilterParams) =>
    [...ordersKeys.lists(), filters] as const,
  details: () => [...ordersKeys.all, "detail"] as const,
  detail: (id: string) => [...ordersKeys.details(), id] as const,
};

/** Extract error message from API error response */
function getErrorMessage(error: unknown, fallback: string): string {
  const axiosError = error as AxiosError<{ message?: string }>;
  return axiosError.response?.data?.message || axiosError.message || fallback;
}

/**
 * Hook to fetch all orders with optional filters
 */
export function useOrders(filters: OrdersFilterParams = {}) {
  const { api, isAuthenticated } = useApiClient();

  return useQuery({
    queryKey: ordersKeys.list(filters),
    queryFn: async () => {
      const params = new URLSearchParams();

      if (filters.status) params.append("status", filters.status);
      if (filters.isCod !== undefined)
        params.append("isCod", String(filters.isCod));
      if (filters.startDate) params.append("startDate", filters.startDate);
      if (filters.endDate) params.append("endDate", filters.endDate);

      const queryString = params.toString();
      const url = queryString ? `/orders?${queryString}` : "/orders";

      const response = await api.get<Order[]>(url);
      return response.data;
    },
    enabled: isAuthenticated,
    staleTime: 30 * 1000, // 30 seconds
  });
}

/**
 * Hook to fetch a single order by ID
 */
export function useOrder(orderId: string) {
  const { api, isAuthenticated } = useApiClient();

  return useQuery({
    queryKey: ordersKeys.detail(orderId),
    queryFn: async () => {
      const response = await api.get<Order>(`/orders/${orderId}`);
      return response.data;
    },
    enabled: isAuthenticated && !!orderId,
  });
}

/**
 * Hook to create a new order
 */
export function useCreateOrder() {
  const { api } = useApiClient();
  const { message } = App.useApp();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateOrderRequest) => {
      const response = await api.post<CreateOrderRequest, Order>(
        "/orders",
        data
      );
      return response.data;
    },
    onSuccess: () => {
      message.success("Orden creada exitosamente");
      queryClient.invalidateQueries({ queryKey: ordersKeys.lists() });
    },
    onError: (error: unknown) => {
      message.error(getErrorMessage(error, "Error al crear la orden"));
    },
  });
}

/**
 * Hook to update an order
 */
export function useUpdateOrder() {
  const { api } = useApiClient();
  const { message } = App.useApp();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: UpdateOrderRequest;
    }) => {
      const response = await api.patch<UpdateOrderRequest, Order>(
        `/orders/${id}`,
        data
      );
      return response.data;
    },
    onSuccess: (_data, variables) => {
      message.success("Orden actualizada exitosamente");
      queryClient.invalidateQueries({ queryKey: ordersKeys.lists() });
      queryClient.invalidateQueries({
        queryKey: ordersKeys.detail(variables.id),
      });
    },
    onError: (error: unknown) => {
      message.error(getErrorMessage(error, "Error al actualizar la orden"));
    },
  });
}

/**
 * Hook to delete an order
 */
export function useDeleteOrder() {
  const { api } = useApiClient();
  const { message } = App.useApp();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (orderId: string) => {
      await api.delete(`/orders/${orderId}`);
    },
    onSuccess: () => {
      message.success("Orden eliminada exitosamente");
      queryClient.invalidateQueries({ queryKey: ordersKeys.lists() });
    },
    onError: (error: unknown) => {
      message.error(getErrorMessage(error, "Error al eliminar la orden"));
    },
  });
}

/**
 * Hook to export orders to CSV
 */
export function useExportOrdersCSV() {
  const { api } = useApiClient();
  const { message } = App.useApp();

  return useMutation({
    mutationFn: async (filters: OrdersFilterParams = {}) => {
      const params = new URLSearchParams();

      if (filters.status) params.append("status", filters.status);
      if (filters.isCod !== undefined)
        params.append("isCod", String(filters.isCod));
      if (filters.startDate) params.append("startDate", filters.startDate);
      if (filters.endDate) params.append("endDate", filters.endDate);

      const queryString = params.toString();
      const url = queryString
        ? `/orders/export/csv?${queryString}`
        : "/orders/export/csv";

      const response = await api.get<Blob>(url, {
        responseType: "blob",
      });

      return response.data;
    },
    onSuccess: (blob) => {
      // Create download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `ordenes_${new Date().toISOString().split("T")[0]}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      message.success("Archivo CSV descargado exitosamente");
    },
    onError: (error: unknown) => {
      message.error(getErrorMessage(error, "Error al descargar el archivo"));
    },
  });
}
