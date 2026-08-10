import { Frown, Meh, Smile, type LucideIcon } from "lucide-react";

export type SentimentTone = "positive" | "neutral" | "negative";

export function getSentimentTone(score: number): SentimentTone {
  if (score >= 25) return "positive";
  if (score <= -25) return "negative";
  return "neutral";
}

export function formatSentiment(score: number): string {
  return score > 0 ? `+${score}` : `${score}`;
}

/** Icon + text color for each sentiment tone — shared by every sentiment display. */
export const SENTIMENT_TONE_CONFIG: Record<
  SentimentTone,
  { icon: LucideIcon; className: string }
> = {
  positive: { icon: Smile, className: "text-success" },
  neutral: { icon: Meh, className: "text-muted-foreground" },
  negative: { icon: Frown, className: "text-destructive" },
};
