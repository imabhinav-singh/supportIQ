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

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useRevenueHistory } from "@/features/subscriptions/hooks/use-subscriptions";
import { formatCurrency } from "@/utils/formatters";

export function RevenueChart() {
  const { data: revenue, isLoading, isError } = useRevenueHistory();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly recurring revenue</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className="h-64 w-full" />
        ) : isError || !revenue ? (
          <p className="text-sm text-muted-foreground">
            Couldn&apos;t load revenue data.
          </p>
        ) : (
          <div
            className="h-64 w-full"
            role="img"
            aria-label="Area chart showing monthly recurring revenue trending upward over the last 6 months"
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenue} margin={{ left: 8, right: 8, top: 8 }}>
                <defs>
                  <linearGradient id="mrrGradient" x1="0" y1="0" x2="0" y2="1">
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
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  className="fill-muted-foreground text-xs"
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  width={64}
                  tickFormatter={(value: number) => formatCurrency(value)}
                  className="fill-muted-foreground text-xs"
                />
                <Tooltip
                  formatter={(value: number) => formatCurrency(value)}
                  contentStyle={{
                    borderRadius: "var(--radius)",
                    borderColor: "hsl(var(--border))",
                    backgroundColor: "hsl(var(--popover))",
                    color: "hsl(var(--popover-foreground))",
                    fontSize: "0.875rem",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="mrr"
                  stroke="hsl(var(--chart-1))"
                  strokeWidth={2}
                  fill="url(#mrrGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
