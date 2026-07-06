"use client";

import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Info, Sparkles } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { AI_INSIGHTS } from "@/features/support-dashboard/data/mock-data";
import type { InsightTone } from "@/features/support-dashboard/types/dashboard.types";

const TONE_CONFIG: Record<
  InsightTone,
  { icon: typeof Info; className: string }
> = {
  positive: { icon: CheckCircle2, className: "text-success" },
  warning: { icon: AlertTriangle, className: "text-warning" },
  neutral: { icon: Info, className: "text-primary" },
};

export function AiInsightsPanel() {
  return (
    <Card className="lg:sticky lg:top-20">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Sparkles className="size-4 text-accent" />
          <CardTitle>Daily insights</CardTitle>
        </div>
        <CardDescription>
          Generated from today&apos;s ticket activity
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {AI_INSIGHTS.map((insight, index) => {
          const { icon: Icon, className } = TONE_CONFIG[insight.tone];
          return (
            <motion.div
              key={insight.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.25,
                delay: index * 0.05,
                ease: "easeOut",
              }}
              className="rounded-lg border bg-secondary/30 p-3"
            >
              <div className="flex items-start gap-2.5">
                <Icon className={cn("mt-0.5 size-4 shrink-0", className)} />
                <div className="min-w-0 space-y-1">
                  <p className="text-sm font-medium leading-none">
                    {insight.title}
                  </p>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {insight.detail}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </CardContent>
    </Card>
  );
}
