"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { useTicketDetail } from "@/features/tickets/detail/context";
import {
  PRIORITY_BADGE_VARIANT,
  STATUS_BADGE_VARIANT,
} from "@/features/tickets/lib/badge-variants";
import { formatDate } from "@/utils/formatters";

export function TicketHeader() {
  const { ticket } = useTicketDetail();

  return (
    <div className="space-y-2">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-sm text-muted-foreground"
      >
        <Link
          href="/tickets"
          className="transition-colors hover:text-foreground"
        >
          Tickets
        </Link>
        <ChevronRight className="size-3.5" aria-hidden="true" />
        <span className="text-foreground">{ticket.id}</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1.5">
          <h1 className="text-2xl font-semibold tracking-tight">
            {ticket.subject}
          </h1>
          <p className="text-sm text-muted-foreground">
            {ticket.customer} · Opened {formatDate(ticket.createdAt)}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={PRIORITY_BADGE_VARIANT[ticket.priority]}>
            {ticket.priority}
          </Badge>
          <Badge variant={STATUS_BADGE_VARIANT[ticket.status]}>
            {ticket.status}
          </Badge>
        </div>
      </div>
    </div>
  );
}
