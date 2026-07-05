import type { Subscription } from "@/features/subscriptions/types/subscription.types";

/**
 * In-memory data store standing in for a database. In a real application,
 * this module would be replaced by a Prisma/Drizzle repository, but the
 * route handlers and client code around it are shaped exactly as they
 * would be against a real persistence layer.
 */
export const subscriptionsStore: Subscription[] = [
  {
    id: "sub_1",
    customerName: "Acme Robotics",
    customerEmail: "billing@acmerobotics.com",
    plan: "enterprise",
    status: "active",
    mrr: 1499,
    createdAt: "2025-11-02T10:00:00.000Z",
  },
  {
    id: "sub_2",
    customerName: "Nova Analytics",
    customerEmail: "finance@novaanalytics.io",
    plan: "pro",
    status: "active",
    mrr: 299,
    createdAt: "2025-12-14T10:00:00.000Z",
  },
  {
    id: "sub_3",
    customerName: "Bright Path Studio",
    customerEmail: "hello@brightpathstudio.com",
    plan: "starter",
    status: "trialing",
    mrr: 0,
    createdAt: "2026-01-20T10:00:00.000Z",
  },
  {
    id: "sub_4",
    customerName: "Kestrel Logistics",
    customerEmail: "ap@kestrellogistics.com",
    plan: "pro",
    status: "past_due",
    mrr: 299,
    createdAt: "2026-02-11T10:00:00.000Z",
  },
  {
    id: "sub_5",
    customerName: "Solstice Media",
    customerEmail: "accounts@solsticemedia.tv",
    plan: "enterprise",
    status: "canceled",
    mrr: 0,
    createdAt: "2026-03-03T10:00:00.000Z",
  },
];

export const revenueHistory = [
  { month: "Jan", mrr: 4200 },
  { month: "Feb", mrr: 4650 },
  { month: "Mar", mrr: 5100 },
  { month: "Apr", mrr: 5400 },
  { month: "May", mrr: 6250 },
  { month: "Jun", mrr: 7098 },
];
