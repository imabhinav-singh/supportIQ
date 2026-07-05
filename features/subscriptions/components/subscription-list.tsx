"use client";

import { AnimatePresence, motion } from "framer-motion";

import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { SubscriptionStatusBadge } from "@/features/subscriptions/components/subscription-status-badge";
import { useSubscriptions } from "@/features/subscriptions/hooks/use-subscriptions";
import { formatCurrency, formatDate } from "@/utils/formatters";

export function SubscriptionList() {
  const { data: subscriptions, isLoading, isError } = useSubscriptions();

  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-16 w-full" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <Card>
        <CardContent className="p-6 text-sm text-muted-foreground">
          Couldn&apos;t load subscriptions. Please refresh the page.
        </CardContent>
      </Card>
    );
  }

  if (!subscriptions || subscriptions.length === 0) {
    return (
      <Card>
        <CardContent className="p-6 text-sm text-muted-foreground">
          No subscriptions yet. Create your first one to get started.
        </CardContent>
      </Card>
    );
  }

  return (
    <ul className="space-y-3">
      <AnimatePresence initial={false}>
        {subscriptions.map((subscription) => (
          <motion.li
            key={subscription.id}
            layout
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <Card>
              <CardContent className="flex items-center justify-between gap-4 p-4">
                <div className="min-w-0 space-y-0.5">
                  <p className="truncate text-sm font-medium">
                    {subscription.customerName}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {subscription.customerEmail} · Since{" "}
                    {formatDate(subscription.createdAt)}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-4">
                  <span className="text-sm font-medium tabular-nums">
                    {formatCurrency(subscription.mrr)}
                    <span className="text-muted-foreground">/mo</span>
                  </span>
                  <SubscriptionStatusBadge status={subscription.status} />
                </div>
              </CardContent>
            </Card>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
