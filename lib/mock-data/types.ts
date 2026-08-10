export type CustomerPlan = "Starter" | "Pro" | "Enterprise";

export interface Customer {
  id: string;
  /** Company / account name. */
  name: string;
  contactName: string;
  email: string;
  phone: string;
  plan: CustomerPlan;
  seats: number;
  /** 0–100. Composite of usage, sentiment, and billing health. */
  healthScore: number;
  createdAt: string;
}

export type AgentRole =
  "Support Engineer" | "Senior Support Engineer" | "Support Lead" | "Team Lead";

export type AgentStatus = "Online" | "Away" | "Offline";

export interface Agent {
  id: string;
  name: string;
  email: string;
  role: AgentRole;
  status: AgentStatus;
}

export const TICKET_CATEGORIES = [
  "Billing",
  "Technical",
  "Account",
  "Feature Request",
  "Onboarding",
  "Bug Report",
  "Integration",
  "Other",
] as const;

export type TicketCategory = (typeof TICKET_CATEGORIES)[number];
