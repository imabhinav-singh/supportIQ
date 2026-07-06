import { Frown, Meh, Smile } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  formatSentiment,
  getSentimentTone,
} from "@/features/tickets/lib/sentiment";

const TONE_CONFIG = {
  positive: { icon: Smile, className: "text-success" },
  neutral: { icon: Meh, className: "text-muted-foreground" },
  negative: { icon: Frown, className: "text-destructive" },
} as const;

export function SentimentBadge({ score }: { score: number }) {
  const tone = getSentimentTone(score);
  const { icon: Icon, className } = TONE_CONFIG[tone];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-sm font-medium tabular-nums",
        className,
      )}
    >
      <Icon className="size-4 shrink-0" />
      {formatSentiment(score)}
    </span>
  );
}
