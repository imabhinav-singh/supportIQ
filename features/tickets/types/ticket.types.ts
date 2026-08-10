import type { TicketCategory } from "@/lib/mock-data/types";

export type TicketPriority = "Urgent" | "High" | "Medium" | "Low";

export type TicketStatus =
  "Open" | "In progress" | "Waiting" | "Resolved" | "Closed";

export interface Ticket {
  id: string;
  subject: string;
  /** FK into MOCK_CUSTOMERS. */
  customerId: string;
  /** Denormalized company name — kept alongside `customerId` so existing
   * display code doesn't need a lookup. */
  customer: string;
  customerEmail: string;
  category: TicketCategory;
  priority: TicketPriority;
  status: TicketStatus;
  /** FK into MOCK_AGENTS, or `null` when unassigned. */
  agentId: string | null;
  /** Denormalized agent name ("Unassigned" when `agentId` is null). */
  agent: string;
  createdAt: string;
  /** -100 (very negative) to 100 (very positive). */
  sentimentScore: number;
  /** Mock AI-generated one-paragraph summary, stored per ticket. */
  aiSummary: string;
}
