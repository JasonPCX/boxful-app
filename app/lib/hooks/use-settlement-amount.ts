import { useQuery } from "@tanstack/react-query";
import { useApiClient } from "./use-api-client";

/** Response shape from GET /orders/settlement-total */
interface SettlementTotalResponse {
  totalSettlementAmount: number;
}

/** Query key for settlement amount */
const settlementKeys = {
  amount: ["settlement", "amount"] as const,
};

/**
 * Formats a number as currency string (e.g. "$ 55.00")
 */
function formatCurrency(amount: unknown): string {
  const num = Number(amount);
  return `$ ${(isNaN(num) ? 0 : num).toFixed(2)}`;
}

/**
 * Hook to fetch the total settlement amount from the API endpoint.
 * Uses GET /orders/settlement-total which returns the server-computed total.
 */
export function useSettlementAmount() {
  const { api, isAuthenticated } = useApiClient();

  const query = useQuery({
    queryKey: settlementKeys.amount,
    queryFn: async () => {
      const response = await api.get<SettlementTotalResponse>(
        "/orders/settlement-total"
      );
      return response.data.totalSettlementAmount;
    },
    enabled: isAuthenticated,
    staleTime: 30 * 1000, // 30 seconds
  });

  return {
    amount: query.data ?? 0,
    formattedAmount: formatCurrency(query.data ?? 0),
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
  };
}
