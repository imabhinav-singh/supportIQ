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
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { TICKET_VOLUME } from "@/features/support-dashboard/data/mock-data";

export function TicketVolumeChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Ticket volume</CardTitle>
        <CardDescription>Received vs. resolved, last 14 days</CardDescription>
      </CardHeader>
      <CardContent>
        <div
          className="h-72 w-full"
          role="img"
          aria-label="Line chart comparing tickets received versus resolved over the last 14 days"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={TICKET_VOLUME}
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
                type="monotone"
                dataKey="received"
                name="Received"
                stroke="hsl(var(--chart-1))"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
                animationDuration={700}
              />
              <Line
                type="monotone"
                dataKey="resolved"
                name="Resolved"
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
            Received
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-[hsl(var(--chart-2))]" />
            Resolved
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
