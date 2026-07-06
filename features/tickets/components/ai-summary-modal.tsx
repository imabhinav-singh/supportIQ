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
import {
  formatSentiment,
  getSentimentTone,
} from "@/features/tickets/lib/sentiment";
import type { Ticket } from "@/features/tickets/types/ticket.types";

function buildSummary(ticket: Ticket): string[] {
  const tone = getSentimentTone(ticket.sentimentScore);
  const toneLine =
    tone === "negative"
      ? "The customer sounds frustrated — prioritize a fast, empathetic response."
      : tone === "positive"
        ? "The customer's tone is calm and cooperative."
        : "The customer's tone is neutral so far.";

  return [
    `${ticket.customer} reported an issue related to "${ticket.subject}". Based on similar past tickets, this is most likely a ${ticket.priority.toLowerCase()}-priority issue that typically takes 1–2 replies to resolve.`,
    toneLine,
    ticket.agent === "Unassigned"
      ? "This ticket is currently unassigned — consider routing it to an available agent."
      : `${ticket.agent} is currently assigned and has handled similar tickets before.`,
  ];
}

interface AiSummaryModalProps {
  ticket: Ticket | null;
  onOpenChange: (open: boolean) => void;
}

export function AiSummaryModal({ ticket, onOpenChange }: AiSummaryModalProps) {
  if (!ticket) return null;
  const summary = buildSummary(ticket);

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
