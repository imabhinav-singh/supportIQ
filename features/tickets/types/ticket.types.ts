export type TicketPriority = "Urgent" | "High" | "Medium" | "Low";

export type TicketStatus =
  "Open" | "In progress" | "Waiting" | "Resolved" | "Closed";

export interface Ticket {
  id: string;
  subject: string;
  customer: string;
  customerEmail: string;
  priority: TicketPriority;
  status: TicketStatus;
  agent: string;
  createdAt: string;
  /** -100 (very negative) to 100 (very positive). */
  sentimentScore: number;
}
