import { MOCK_AGENTS, MOCK_TICKETS } from "@/lib/mock-data";
import type {
  TicketPriority,
  TicketStatus,
} from "@/features/tickets/types/ticket.types";

export { MOCK_TICKETS };

export const AGENT_OPTIONS: string[] = [
  ...MOCK_AGENTS.map((agent) => agent.name),
  "Unassigned",
];

export const PRIORITY_OPTIONS: TicketPriority[] = [
  "Urgent",
  "High",
  "Medium",
  "Low",
];

export const STATUS_OPTIONS: TicketStatus[] = [
  "Open",
  "In progress",
  "Waiting",
  "Resolved",
  "Closed",
];
