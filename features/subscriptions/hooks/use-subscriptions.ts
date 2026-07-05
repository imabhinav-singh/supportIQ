import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { subscriptionsApi } from "@/features/subscriptions/api/subscriptions.api";
import type { CreateSubscriptionInput } from "@/features/subscriptions/types/subscription.types";

export const subscriptionsKeys = {
  all: ["subscriptions"] as const,
  list: () => [...subscriptionsKeys.all, "list"] as const,
  revenue: () => [...subscriptionsKeys.all, "revenue"] as const,
};

export function useSubscriptions() {
  return useQuery({
    queryKey: subscriptionsKeys.list(),
    queryFn: subscriptionsApi.list,
  });
}

export function useRevenueHistory() {
  return useQuery({
    queryKey: subscriptionsKeys.revenue(),
    queryFn: subscriptionsApi.revenueHistory,
  });
}

export function useCreateSubscription() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateSubscriptionInput) =>
      subscriptionsApi.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: subscriptionsKeys.list() });
    },
  });
}
