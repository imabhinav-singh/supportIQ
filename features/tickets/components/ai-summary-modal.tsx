"use client";

import { Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { buildTicketSummary } from "@/features/tickets/lib/ai-summary";
import {
  formatSentiment,
  getSentimentTone,
} from "@/features/tickets/lib/sentiment";
import type { Ticket } from "@/features/tickets/types/ticket.types";

interface AiSummaryModalProps {
  ticket: Ticket | null;
  onOpenChange: (open: boolean) => void;
}

export function AiSummaryModal({ ticket, onOpenChange }: AiSummaryModalProps) {
  if (!ticket) return null;
  const summary = buildTicketSummary(ticket);

  return (
    <Dialog open={!!ticket} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <div className="flex items-center gap-2">
            <Sparkles className="size-4 text-accent" />
            <DialogTitle>AI summary — {ticket.id}</DialogTitle>
          </div>
          <DialogDescription>{ticket.subject}</DialogDescription>
        </DialogHeader>

        <div className="space-y-3 text-sm">
          {summary.map((line) => (
            <p key={line} className="text-muted-foreground">
              {line}
            </p>
          ))}
        </div>

        <div className="flex items-center gap-2 border-t pt-3 text-xs text-muted-foreground">
          <span>Sentiment:</span>
          <Badge
            variant={
              getSentimentTone(ticket.sentimentScore) === "negative"
                ? "destructive"
                : "secondary"
            }
          >
            {formatSentiment(ticket.sentimentScore)}
          </Badge>
          <span className="ml-auto">Generated just now</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
