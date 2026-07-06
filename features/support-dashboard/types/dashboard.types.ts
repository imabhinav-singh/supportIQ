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

export interface KpiMetric {
  label: string;
  value: string;
  delta: number;
  deltaLabel: string;
  trend: "up" | "down";
  /** Whether an "up" trend is good news for this metric (false for e.g. response time). */
  positiveDirection: "up" | "down";
}

export type InsightTone = "positive" | "warning" | "neutral";

export interface AiInsight {
  id: string;
  title: string;
  detail: string;
  tone: InsightTone;
}
