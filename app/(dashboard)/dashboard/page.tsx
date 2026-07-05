"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { PageHeader } from "@/components/shared/page-header";
import {
  RevenueChart,
  SubscriptionForm,
  SubscriptionList,
} from "@/features/subscriptions";

export default function DashboardPage() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Subscriptions"
        description="Monitor recurring revenue and manage customer subscriptions."
        actions={
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button>New subscription</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create subscription</DialogTitle>
              </DialogHeader>
              <SubscriptionForm onSuccess={() => setIsCreateOpen(false)} />
            </DialogContent>
          </Dialog>
        }
      />

      <RevenueChart />

      <div className="space-y-3">
        <h2 className="text-sm font-medium text-muted-foreground">
          All customers
        </h2>
        <SubscriptionList />
      </div>
    </div>
  );
}
