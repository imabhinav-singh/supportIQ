import type {
  TicketPriority,
  TicketStatus,
} from "@/features/tickets/types/ticket.types";

type BadgeVariant =
  | "default"
  | "accent"
  | "secondary"
  | "destructive"
  | "success"
  | "warning"
  | "outline";

/** Badge color for each ticket priority — used anywhere a priority renders as a badge. */
export const PRIORITY_BADGE_VARIANT: Record<TicketPriority, BadgeVariant> = {
  Urgent: "destructive",
  High: "warning",
  Medium: "default",
  Low: "secondary",
};

/** Badge color for each ticket status — used anywhere a status renders as a badge. */
export const STATUS_BADGE_VARIANT: Record<TicketStatus, BadgeVariant> = {
  Open: "default",
  "In progress": "accent",
  Waiting: "secondary",
  Resolved: "success",
  Closed: "outline",
};
