"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SENTIMENT_DISTRIBUTION } from "@/features/analytics/data/mock-analytics";
import type { SentimentCategory } from "@/features/analytics/types/analytics.types";

const SENTIMENT_COLOR: Record<SentimentCategory, string> = {
  Positive: "hsl(var(--success))",
  Neutral: "hsl(var(--muted-foreground))",
  Negative: "hsl(var(--destructive))",
};

export function SentimentDistributionChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sentiment distribution</CardTitle>
        <CardDescription>
          Across all tickets analyzed this month
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div
          className="h-72 w-full"
          role="img"
          aria-label="Bar chart showing ticket counts by sentiment: positive, neutral, and negative"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={SENTIMENT_DISTRIBUTION}
              margin={{ left: 4, right: 8, top: 8 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                className="stroke-border"
              />
              <XAxis
                dataKey="sentiment"
                tickLine={false}
                axisLine={false}
                className="fill-muted-foreground text-xs"
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={40}
                className="fill-muted-foreground text-xs"
              />
              <Tooltip
                cursor={{ fill: "hsl(var(--secondary))" }}
                contentStyle={{
                  borderRadius: "var(--radius)",
                  borderColor: "hsl(var(--border))",
                  backgroundColor: "hsl(var(--popover))",
                  color: "hsl(var(--popover-foreground))",
                  fontSize: "0.8rem",
                }}
              />
              <Bar
                dataKey="count"
                name="Tickets"
                radius={[6, 6, 0, 0]}
                maxBarSize={64}
                animationDuration={600}
              >
                {SENTIMENT_DISTRIBUTION.map((entry) => (
                  <Cell
                    key={entry.sentiment}
                    fill={SENTIMENT_COLOR[entry.sentiment]}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
