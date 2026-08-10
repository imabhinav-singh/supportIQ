import type { TicketPriority } from "@/features/tickets/types/ticket.types";

export type { TicketPriority };

export interface TicketVolumePoint {
  date: string;
  received: number;
  resolved: number;
}

export interface TicketCategoryPoint {
  category: string;
  count: number;
}

export interface TicketPriorityPoint {
  priority: TicketPriority;
  count: number;
}

export type { KpiMetric } from "@/types/kpi.types";

export type InsightTone = "positive" | "warning" | "neutral";

export interface AiInsight {
  id: string;
  title: string;
  detail: string;
  tone: InsightTone;
}
