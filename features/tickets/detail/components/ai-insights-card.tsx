"use client";

import * as React from "react";
import { Sparkles, Wand2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useTicketDetail } from "@/features/tickets/detail/context";
import {
  buildSuggestedReply,
  buildTicketSummary,
} from "@/features/tickets/lib/ai-summary";
import {
  SENTIMENT_TONE_CONFIG,
  formatSentiment,
  getSentimentTone,
  type SentimentTone,
} from "@/features/tickets/lib/sentiment";

const SENTIMENT_DESCRIPTION: Record<SentimentTone, string> = {
  positive: "The customer's tone is calm and cooperative.",
  neutral: "The customer's tone is neutral so far.",
  negative: "The customer sounds frustrated — respond with empathy.",
};

export function AiInsightsCard() {
  const { ticket, setDraftReply } = useTicketDetail();
  const [copied, setCopied] = React.useState(false);

  const summary = React.useMemo(() => buildTicketSummary(ticket), [ticket]);
  const suggestedReply = React.useMemo(
    () => buildSuggestedReply(ticket),
    [ticket],
  );
  const tone = getSentimentTone(ticket.sentimentScore);
  const { icon: SentimentIcon, className: sentimentClassName } =
    SENTIMENT_TONE_CONFIG[tone];

  function handleUseReply() {
    setDraftReply(suggestedReply);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Sparkles className="size-4 text-accent" aria-hidden="true" />
          <CardTitle>AI insights</CardTitle>
        </div>
        <CardDescription>
          Generated from this ticket&apos;s conversation
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Summary
          </p>
          <div className="space-y-1.5">
            {summary.map((line) => (
              <p key={line} className="text-sm text-muted-foreground">
                {line}
              </p>
            ))}
          </div>
        </div>

        <div className="space-y-2 border-t pt-4">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Suggested reply
          </p>
          <p className="rounded-lg border bg-secondary/30 p-3 text-sm text-muted-foreground">
            {suggestedReply}
          </p>
          <Button
            variant="accent"
            size="sm"
            className="gap-1.5"
            onClick={handleUseReply}
          >
            <Wand2 className="size-3.5" aria-hidden="true" />
            {copied ? "Added to reply box" : "Use this reply"}
          </Button>
        </div>

        <div className="space-y-2 border-t pt-4">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Sentiment analysis
          </p>
          <div className="flex items-center gap-2">
            <SentimentIcon
              className={`size-5 ${sentimentClassName}`}
              aria-hidden="true"
            />
            <span
              className={`text-lg font-semibold tabular-nums ${sentimentClassName}`}
            >
              {formatSentiment(ticket.sentimentScore)}
            </span>
            <Badge
              variant={
                tone === "negative"
                  ? "destructive"
                  : tone === "positive"
                    ? "success"
                    : "secondary"
              }
            >
              {tone}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            {SENTIMENT_DESCRIPTION[tone]}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
