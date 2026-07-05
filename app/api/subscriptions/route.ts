import { NextResponse } from "next/server";

import { createSubscriptionSchema } from "@/features/subscriptions/schemas/subscription.schema";
import { subscriptionsStore } from "@/features/subscriptions/api/subscriptions.store";
import type { Subscription } from "@/features/subscriptions/types/subscription.types";

const PLAN_MRR: Record<Subscription["plan"], number> = {
  starter: 0,
  pro: 299,
  enterprise: 1499,
};

export async function GET() {
  return NextResponse.json({ data: subscriptionsStore });
}

export async function POST(request: Request) {
  const json = await request.json();
  const parsed = createSubscriptionSchema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json(
      {
        message: "Validation failed.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 422 },
    );
  }

  const { customerName, customerEmail, plan } = parsed.data;

  const subscription: Subscription = {
    id: `sub_${subscriptionsStore.length + 1}_${Date.now()}`,
    customerName,
    customerEmail,
    plan,
    status: "trialing",
    mrr: PLAN_MRR[plan],
    createdAt: new Date().toISOString(),
  };

  subscriptionsStore.unshift(subscription);

  return NextResponse.json({ data: subscription }, { status: 201 });
}
