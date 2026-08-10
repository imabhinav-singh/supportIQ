"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { TICKET_PRIORITIES } from "@/features/support-dashboard/data/mock-data";
import type { TicketPriority } from "@/features/support-dashboard/types/dashboard.types";

const PRIORITY_COLOR: Record<TicketPriority, string> = {
  Urgent: "hsl(var(--destructive))",
  High: "hsl(var(--chart-5))",
  Medium: "hsl(var(--chart-1))",
  Low: "hsl(var(--chart-2))",
};

const total = TICKET_PRIORITIES.reduce((sum, item) => sum + item.count, 0);

export function TicketPriorityChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Tickets by priority</CardTitle>
        <CardDescription>Currently open across all queues</CardDescription>
      </CardHeader>
      <CardContent>
        <div
          className="h-72 w-full"
          role="img"
          aria-label="Donut chart showing the share of open tickets by priority level"
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={TICKET_PRIORITIES}
                dataKey="count"
                nameKey="priority"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={2}
                animationDuration={600}
              >
                {TICKET_PRIORITIES.map((entry) => (
                  <Cell
                    key={entry.priority}
                    fill={PRIORITY_COLOR[entry.priority]}
                    stroke="transparent"
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number, name: string) => [
                  `${value} (${((value / total) * 100).toFixed(0)}%)`,
                  name,
                ]}
                contentStyle={{
                  borderRadius: "var(--radius)",
                  borderColor: "hsl(var(--border))",
                  backgroundColor: "hsl(var(--popover))",
                  color: "hsl(var(--popover-foreground))",
                  fontSize: "0.8rem",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
          {TICKET_PRIORITIES.map((entry) => (
            <span key={entry.priority} className="flex items-center gap-1.5">
              <span
                className="size-2 rounded-full"
                style={{ backgroundColor: PRIORITY_COLOR[entry.priority] }}
              />
              {entry.priority}
              <span className="ml-auto tabular-nums">{entry.count}</span>
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
