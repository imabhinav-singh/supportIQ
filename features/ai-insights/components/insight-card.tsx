"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  CalendarDays,
  ChevronDown,
  Lightbulb,
  ShieldAlert,
  Sparkles,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MarkdownContent } from "@/components/shared/markdown-content";
import { cn } from "@/lib/utils";
import type {
  InsightCard as InsightCardData,
  InsightIconName,
} from "@/features/ai-insights/types/insight.types";

const ICON_MAP: Record<InsightIconName, LucideIcon> = {
  "calendar-days": CalendarDays,
  "alert-triangle": AlertTriangle,
  lightbulb: Lightbulb,
  "trending-up": TrendingUp,
  "shield-alert": ShieldAlert,
  users: Users,
};

function confidenceVariant(
  confidence: number,
): "success" | "default" | "warning" {
  if (confidence >= 85) return "success";
  if (confidence >= 65) return "default";
  return "warning";
}

function formatGeneratedAt(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

const COLLAPSED_HEIGHT = 216;

function InsightCardImpl({
  card,
  index = 0,
}: {
  card: InsightCardData;
  index?: number;
}) {
  const [expanded, setExpanded] = React.useState(false);
  const contentRef = React.useRef<HTMLDivElement>(null);
  const [overflows, setOverflows] = React.useState(false);
  const Icon = ICON_MAP[card.icon];
  const contentId = `insight-content-${card.id}`;

  React.useEffect(() => {
    if (contentRef.current) {
      setOverflows(contentRef.current.scrollHeight > COLLAPSED_HEIGHT + 8);
    }
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05, ease: "easeOut" }}
    >
      <Card className="flex h-full flex-col">
        <CardHeader className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <CardTitle className="text-base">{card.title}</CardTitle>
            </div>
            <Badge
              variant={confidenceVariant(card.confidence)}
              className="shrink-0 gap-1"
            >
              <Sparkles className="size-3" aria-hidden="true" />
              {card.confidence}% confidence
            </Badge>
          </div>
          <CardDescription>{card.description}</CardDescription>
        </CardHeader>

        <CardContent className="flex flex-1 flex-col">
          <motion.div
            id={contentId}
            ref={contentRef}
            animate={{
              height: expanded || !overflows ? "auto" : COLLAPSED_HEIGHT,
            }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className={cn(
              "relative overflow-hidden",
              !expanded && overflows && "mask-fade-bottom",
            )}
          >
            <MarkdownContent content={card.content} />
          </motion.div>

          <div className="mt-3 flex items-center justify-between border-t pt-3">
            <p className="text-xs text-muted-foreground">
              Generated {formatGeneratedAt(card.generatedAt)}
            </p>
            {overflows && (
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="flex items-center gap-1 text-xs font-medium text-primary outline-none transition-colors hover:text-primary/80 focus-visible:ring-2 focus-visible:ring-ring"
                aria-expanded={expanded}
                aria-controls={contentId}
              >
                {expanded ? "Show less" : "Show full report"}
                <motion.span
                  animate={{ rotate: expanded ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  aria-hidden="true"
                >
                  <ChevronDown className="size-3.5" />
                </motion.span>
              </button>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

// Memoized: `card` is a stable reference from the static INSIGHT_CARDS
// array, so once mounted, none of these ever need to re-render each other.
export const InsightCard = React.memo(InsightCardImpl);
