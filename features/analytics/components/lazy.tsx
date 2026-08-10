"use client";

import dynamic from "next/dynamic";

import { ChartSkeleton } from "@/components/shared/chart-skeleton";

export const CsatTrendChart = dynamic(
  () =>
    import("@/features/analytics/components/csat-trend-chart").then(
      (mod) => mod.CsatTrendChart,
    ),
  { loading: () => <ChartSkeleton />, ssr: false },
);

export const ResponseTimeChart = dynamic(
  () =>
    import("@/features/analytics/components/response-time-chart").then(
      (mod) => mod.ResponseTimeChart,
    ),
  { loading: () => <ChartSkeleton />, ssr: false },
);

export const SentimentDistributionChart = dynamic(
  () =>
    import("@/features/analytics/components/sentiment-distribution-chart").then(
      (mod) => mod.SentimentDistributionChart,
    ),
  { loading: () => <ChartSkeleton />, ssr: false },
);

export const TicketHeatmapChart = dynamic(
  () =>
    import("@/features/analytics/components/ticket-heatmap-chart").then(
      (mod) => mod.TicketHeatmapChart,
    ),
  { loading: () => <ChartSkeleton />, ssr: false },
);
