"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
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
import { CSAT_TREND } from "@/features/analytics/data/mock-analytics";

export function CsatTrendChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>CSAT trend</CardTitle>
        <CardDescription>
          Daily customer satisfaction score, last 14 days
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div
          className="h-72 w-full"
          role="img"
          aria-label="Area chart showing daily CSAT score over the last 14 days"
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={CSAT_TREND} margin={{ left: 4, right: 8, top: 8 }}>
              <defs>
                <linearGradient id="csatGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="hsl(var(--chart-1))"
                    stopOpacity={0.4}
                  />
                  <stop
                    offset="95%"
                    stopColor="hsl(var(--chart-1))"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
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
                domain={[80, 100]}
                tickLine={false}
                axisLine={false}
                width={36}
                unit="%"
                className="fill-muted-foreground text-xs"
              />
              <Tooltip
                formatter={(value: number) => [`${value}%`, "CSAT"]}
                contentStyle={{
                  borderRadius: "var(--radius)",
                  borderColor: "hsl(var(--border))",
                  backgroundColor: "hsl(var(--popover))",
                  color: "hsl(var(--popover-foreground))",
                  fontSize: "0.8rem",
                }}
              />
              <Area
                type="monotone"
                dataKey="csat"
                name="CSAT"
                stroke="hsl(var(--chart-1))"
                strokeWidth={2}
                fill="url(#csatGradient)"
                animationDuration={700}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
