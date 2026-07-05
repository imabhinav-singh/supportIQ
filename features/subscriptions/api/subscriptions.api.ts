import { apiClient } from "@/services/api-client";
import type {
  CreateSubscriptionInput,
  RevenueDataPoint,
  Subscription,
} from "@/features/subscriptions/types/subscription.types";

interface SubscriptionsResponse {
  data: Subscription[];
}

interface RevenueResponse {
  data: RevenueDataPoint[];
}

interface CreateSubscriptionResponse {
  data: Subscription;
}

export const subscriptionsApi = {
  list: () =>
    apiClient.get<SubscriptionsResponse>("/subscriptions").then((r) => r.data),

  create: (input: CreateSubscriptionInput) =>
    apiClient
      .post<CreateSubscriptionResponse>("/subscriptions", input)
      .then((r) => r.data),

  revenueHistory: () =>
    apiClient.get<RevenueResponse>("/revenue").then((r) => r.data),
};
