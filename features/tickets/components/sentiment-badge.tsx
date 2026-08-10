import { cn } from "@/lib/utils";
import {
  SENTIMENT_TONE_CONFIG,
  formatSentiment,
  getSentimentTone,
} from "@/features/tickets/lib/sentiment";

export function SentimentBadge({ score }: { score: number }) {
  const tone = getSentimentTone(score);
  const { icon: Icon, className } = SENTIMENT_TONE_CONFIG[tone];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-sm font-medium tabular-nums",
        className,
      )}
    >
      <Icon className="size-4 shrink-0" aria-hidden="true" />
      {formatSentiment(score)}
    </span>
  );
}
