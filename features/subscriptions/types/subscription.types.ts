export type SubscriptionPlan = "starter" | "pro" | "enterprise";

export type SubscriptionStatus =
  "active" | "trialing" | "past_due" | "canceled";

export interface Subscription {
  id: string;
  customerName: string;
  customerEmail: string;
  plan: SubscriptionPlan;
  status: SubscriptionStatus;
  mrr: number;
  createdAt: string;
}

export interface RevenueDataPoint {
  month: string;
  mrr: number;
}

export type CreateSubscriptionInput = Pick<
  Subscription,
  "customerName" | "customerEmail" | "plan"
>;
