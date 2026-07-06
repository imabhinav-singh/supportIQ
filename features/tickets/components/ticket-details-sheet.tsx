"use client";

import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { SentimentBadge } from "@/features/tickets/components/sentiment-badge";
import type { Ticket } from "@/features/tickets/types/ticket.types";

const PRIORITY_VARIANT = {
  Urgent: "destructive",
  High: "warning",
  Medium: "default",
  Low: "secondary",
} as const;

const STATUS_VARIANT = {
  Open: "default",
  "In progress": "accent",
  Waiting: "secondary",
  Resolved: "success",
  Closed: "outline",
} as const;

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

interface TicketDetailsSheetProps {
  ticket: Ticket | null;
  onOpenChange: (open: boolean) => void;
}

export function TicketDetailsSheet({
  ticket,
  onOpenChange,
}: TicketDetailsSheetProps) {
  return (
    <Sheet open={!!ticket} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full gap-6 overflow-y-auto sm:max-w-lg"
      >
        {ticket ? (
          <>
            <SheetHeader className="border-b border-sidebar-border pb-4">
              <SheetDescription>{ticket.id}</SheetDescription>
              <SheetTitle className="text-base font-semibold text-sidebar-foreground">
                {ticket.subject}
              </SheetTitle>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Badge variant={PRIORITY_VARIANT[ticket.priority]}>
                  {ticket.priority}
                </Badge>
                <Badge variant={STATUS_VARIANT[ticket.status]}>
                  {ticket.status}
                </Badge>
              </div>
            </SheetHeader>

            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div className="space-y-1">
                <dt className="text-xs text-muted-foreground">Customer</dt>
                <dd className="font-medium">{ticket.customer}</dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs text-muted-foreground">Contact email</dt>
                <dd className="truncate font-medium">{ticket.customerEmail}</dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs text-muted-foreground">
                  Assigned agent
                </dt>
                <dd className="font-medium">{ticket.agent}</dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs text-muted-foreground">Created</dt>
                <dd className="font-medium">{formatDate(ticket.createdAt)}</dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs text-muted-foreground">Sentiment</dt>
                <dd>
                  <SentimentBadge score={ticket.sentimentScore} />
                </dd>
              </div>
            </dl>

            <div className="space-y-3 border-t border-sidebar-border pt-4">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Conversation
              </p>
              <div className="rounded-lg border border-sidebar-border bg-secondary/30 p-3 text-sm">
                <p className="mb-1 text-xs font-medium text-muted-foreground">
                  {ticket.customer} · {formatDate(ticket.createdAt)}
                </p>
                <p>
                  {ticket.subject}. Could someone help me look into this?
                  It&apos;s affecting our team.
                </p>
              </div>
              {ticket.agent !== "Unassigned" && ticket.status !== "Open" ? (
                <div className="rounded-lg border border-primary/20 bg-primary/10 p-3 text-sm">
                  <p className="mb-1 text-xs font-medium text-muted-foreground">
                    {ticket.agent}
                  </p>
                  <p>
                    Thanks for flagging this — I&apos;m looking into it now and
                    will follow up shortly with next steps.
                  </p>
                </div>
              ) : null}
            </div>
          </>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
