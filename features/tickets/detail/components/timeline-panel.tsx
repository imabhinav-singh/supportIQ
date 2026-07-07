"use client";

import {
  Flag,
  MessageSquare,
  Paperclip,
  StickyNote,
  Tag as TagIcon,
  UserCheck,
  Zap,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTicketDetail } from "@/features/tickets/detail/context";
import type { TimelineEventType } from "@/features/tickets/detail/types";

const TYPE_ICON: Record<TimelineEventType, typeof Zap> = {
  created: Zap,
  assigned: UserCheck,
  status: Flag,
  priority: Flag,
  message: MessageSquare,
  note: StickyNote,
  tag: TagIcon,
  attachment: Paperclip,
};

function formatTime(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function TimelinePanel() {
  const { ticket } = useTicketDetail();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Timeline</CardTitle>
      </CardHeader>
      <CardContent>
        <ol className="space-y-4">
          {ticket.timeline.map((event, index) => {
            const Icon = TYPE_ICON[event.type];
            const isLast = index === ticket.timeline.length - 1;

            return (
              <li key={event.id} className="relative flex gap-3 pb-1">
                {!isLast && (
                  <span className="absolute left-[15px] top-7 h-[calc(100%-4px)] w-px bg-border" />
                )}
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full border bg-secondary/40">
                  <Icon className="size-3.5 text-muted-foreground" />
                </span>
                <div className="min-w-0 flex-1 pt-1">
                  <p className="text-sm font-medium leading-none">
                    {event.label}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {event.actor} · {formatTime(event.timestamp)}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </CardContent>
    </Card>
  );
}
