"use client";

import { motion } from "framer-motion";
import { TrendingDown, TrendingUp } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { KpiMetric } from "@/features/support-dashboard/types/dashboard.types";

interface KpiCardProps {
  metric: KpiMetric;
  index?: number;
}

export function KpiCard({ metric, index = 0 }: KpiCardProps) {
  const isGoodTrend = metric.trend === metric.positiveDirection;
  const TrendIcon = metric.trend === "up" ? TrendingUp : TrendingDown;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05, ease: "easeOut" }}
    >
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {metric.label}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-3xl font-semibold tabular-nums tracking-tight">
              {metric.value}
            </p>
            <span
              className={cn(
                "flex shrink-0 items-center gap-1 text-xs font-medium",
                isGoodTrend ? "text-success" : "text-destructive",
              )}
            >
              <TrendIcon className="size-3.5" />
              {metric.delta}%
            </span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            {metric.deltaLabel}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
