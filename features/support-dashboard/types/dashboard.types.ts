export type TicketPriority = "Urgent" | "High" | "Medium" | "Low";

export type TicketStatus = "Open" | "In progress" | "Waiting" | "Resolved";

export interface RecentTicket {
  id: string;
  subject: string;
  customer: string;
  priority: TicketPriority;
  status: TicketStatus;
  agent: string;
  updatedAgo: string;
}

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
