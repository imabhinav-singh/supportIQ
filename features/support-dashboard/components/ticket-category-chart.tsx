"use client";

import {
  Bar,
  BarChart,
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
import { TICKET_CATEGORIES } from "@/features/support-dashboard/data/mock-data";

export function TicketCategoryChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Tickets by category</CardTitle>
        <CardDescription>Last 30 days</CardDescription>
      </CardHeader>
      <CardContent>
        <div
          className="h-72 w-full"
          role="img"
          aria-label="Bar chart showing ticket count by category over the last 30 days"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={TICKET_CATEGORIES}
              margin={{ left: 4, right: 8, top: 8 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                className="stroke-border"
              />
              <XAxis
                dataKey="category"
                tickLine={false}
                axisLine={false}
                interval={0}
                angle={-20}
                textAnchor="end"
                height={50}
                className="fill-muted-foreground text-xs"
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                width={32}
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
                fill="hsl(var(--primary))"
                radius={[6, 6, 0, 0]}
                maxBarSize={40}
                animationDuration={600}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
