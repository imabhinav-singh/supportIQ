"use client";

import dynamic from "next/dynamic";

import { ChartSkeleton } from "@/components/shared/chart-skeleton";

// Recharts is one of the heaviest dependencies in the app. Code-splitting
// each chart into its own chunk (loaded only once this section is about
// to render) keeps it out of the initial JS the dashboard route ships,
// which is the single biggest lever for this page's Lighthouse score.
export const TicketVolumeChart = dynamic(
  () =>
    import("@/features/support-dashboard/components/ticket-volume-chart").then(
      (mod) => mod.TicketVolumeChart,
    ),
  { loading: () => <ChartSkeleton />, ssr: false },
);

export const TicketCategoryChart = dynamic(
  () =>
    import("@/features/support-dashboard/components/ticket-category-chart").then(
      (mod) => mod.TicketCategoryChart,
    ),
  { loading: () => <ChartSkeleton />, ssr: false },
);

export const TicketPriorityChart = dynamic(
  () =>
    import("@/features/support-dashboard/components/ticket-priority-chart").then(
      (mod) => mod.TicketPriorityChart,
    ),
  { loading: () => <ChartSkeleton />, ssr: false },
);
