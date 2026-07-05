import { Badge } from "@/components/ui/badge";
import type { SubscriptionStatus } from "@/features/subscriptions/types/subscription.types";

const STATUS_CONFIG: Record<
  SubscriptionStatus,
  {
    label: string;
    variant: "success" | "secondary" | "destructive" | "outline";
  }
> = {
  active: { label: "Active", variant: "success" },
  trialing: { label: "Trialing", variant: "secondary" },
  past_due: { label: "Past due", variant: "destructive" },
  canceled: { label: "Canceled", variant: "outline" },
};

export function SubscriptionStatusBadge({
  status,
}: {
  status: SubscriptionStatus;
}) {
  const config = STATUS_CONFIG[status];
  return <Badge variant={config.variant}>{config.label}</Badge>;
}
