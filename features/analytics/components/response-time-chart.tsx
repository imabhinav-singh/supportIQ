"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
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
import { RESPONSE_TIME_TREND } from "@/features/analytics/data/mock-analytics";

export function ResponseTimeChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Response &amp; resolution time</CardTitle>
        <CardDescription>
          First response (minutes) vs. resolution (hours), last 14 days
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div
          className="h-72 w-full"
          role="img"
          aria-label="Line chart comparing first response time and resolution time over the last 14 days"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={RESPONSE_TIME_TREND}
              margin={{ left: 4, right: 8, top: 8 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                className="stroke-border"
              />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                interval={1}
                className="fill-muted-foreground text-xs"
              />
              <YAxis
                yAxisId="left"
                tickLine={false}
                axisLine={false}
                width={32}
                className="fill-muted-foreground text-xs"
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                tickLine={false}
                axisLine={false}
                width={32}
                className="fill-muted-foreground text-xs"
              />
              <Tooltip
                contentStyle={{
                  borderRadius: "var(--radius)",
                  borderColor: "hsl(var(--border))",
                  backgroundColor: "hsl(var(--popover))",
                  color: "hsl(var(--popover-foreground))",
                  fontSize: "0.8rem",
                }}
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="firstResponseMinutes"
                name="First response (min)"
                stroke="hsl(var(--chart-1))"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
                animationDuration={700}
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="resolutionHours"
                name="Resolution (hrs)"
                stroke="hsl(var(--chart-2))"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
                animationDuration={700}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-[hsl(var(--chart-1))]" />
            First response (min)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-[hsl(var(--chart-2))]" />
            Resolution (hrs)
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
