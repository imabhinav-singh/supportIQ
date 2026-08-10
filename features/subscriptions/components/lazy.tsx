"use client";

import dynamic from "next/dynamic";

import { ChartSkeleton } from "@/components/shared/chart-skeleton";

export const RevenueChart = dynamic(
  () =>
    import("@/features/subscriptions/components/revenue-chart").then(
      (mod) => mod.RevenueChart,
    ),
  { loading: () => <ChartSkeleton />, ssr: false },
);
