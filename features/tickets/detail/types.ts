import type { Ticket } from "@/features/tickets/types/ticket.types";

export interface CustomerInfo {
  name: string;
  email: string;
  phone: string;
  company: string;
}

export type MessageAuthorType = "customer" | "agent";

export interface Message {
  id: string;
  author: string;
  authorType: MessageAuthorType;
  body: string;
  createdAt: string;
}

export interface InternalNote {
  id: string;
  author: string;
  body: string;
  createdAt: string;
}

export interface Attachment {
  id: string;
  name: string;
  size: number;
  note?: string;
  uploadedBy: string;
  uploadedAt: string;
}

export type TimelineEventType =
  | "created"
  | "assigned"
  | "status"
  | "priority"
  | "message"
  | "note"
  | "tag"
  | "attachment";

export interface TimelineEvent {
  id: string;
  type: TimelineEventType;
  label: string;
  actor: string;
  timestamp: string;
}

export interface TicketDetail extends Ticket {
  customerInfo: CustomerInfo;
  tags: string[];
  messages: Message[];
  internalNotes: InternalNote[];
  attachments: Attachment[];
  timeline: TimelineEvent[];
}
