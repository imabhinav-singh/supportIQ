"use client";

import * as React from "react";
import {
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { TICKET_HEATMAP } from "@/features/analytics/data/mock-analytics";
import type { HeatmapCell } from "@/features/analytics/types/analytics.types";

const CELL_WIDTH = 34;
const CELL_HEIGHT = 24;
const MAX_VALUE = Math.max(...TICKET_HEATMAP.map((cell) => cell.value));

function heatColor(value: number): string {
  const intensity = 0.12 + 0.85 * (value / MAX_VALUE);
  return `hsl(var(--chart-1) / ${intensity})`;
}

interface CellShapeProps {
  cx?: number;
  cy?: number;
  payload?: HeatmapCell;
}

function HeatCell({ cx, cy, payload }: CellShapeProps) {
  if (cx === undefined || cy === undefined || !payload) return null;
  return (
    <rect
      x={cx - CELL_WIDTH / 2}
      y={cy - CELL_HEIGHT / 2}
      width={CELL_WIDTH - 3}
      height={CELL_HEIGHT - 3}
      rx={4}
      fill={heatColor(payload.value)}
    />
  );
}

function HeatmapTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: { payload: HeatmapCell }[];
}) {
  if (!active || !payload?.length) return null;
  const cell = payload[0]!.payload;
  return (
    <div className="shadow-soft-lg rounded-lg border bg-popover px-3 py-2 text-xs text-popover-foreground">
      <p className="font-medium">
        {cell.day}, {cell.hourLabel}
      </p>
      <p className="text-muted-foreground">{cell.value} tickets</p>
    </div>
  );
}

export function TicketHeatmapChart() {
  const days = React.useMemo(
    () => Array.from(new Set(TICKET_HEATMAP.map((cell) => cell.day))),
    [],
  );
  const hourLabels = React.useMemo(
    () => Array.from(new Set(TICKET_HEATMAP.map((cell) => cell.hourLabel))),
    [],
  );
  const chartWidth = Math.max(560, hourLabels.length * 70 + 60);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Ticket volume by time of day</CardTitle>
        <CardDescription>
          Darker cells mean more tickets were opened in that window
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <div
            className="h-80"
            style={{ minWidth: chartWidth }}
            role="img"
            aria-label="Heat map showing ticket volume by day of week and time of day, with higher volume during weekday business hours"
          >
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ left: 8, right: 16, top: 8, bottom: 8 }}>
                <XAxis
                  type="category"
                  dataKey="hourLabel"
                  allowDuplicatedCategory={false}
                  domain={hourLabels}
                  tickLine={false}
                  axisLine={false}
                  className="fill-muted-foreground text-xs"
                />
                <YAxis
                  type="category"
                  dataKey="day"
                  allowDuplicatedCategory={false}
                  domain={days}
                  reversed
                  tickLine={false}
                  axisLine={false}
                  width={40}
                  className="fill-muted-foreground text-xs"
                />
                <ZAxis dataKey="value" range={[0, MAX_VALUE]} />
                <Tooltip cursor={false} content={<HeatmapTooltip />} />
                <Scatter
                  data={TICKET_HEATMAP}
                  shape={<HeatCell />}
                  isAnimationActive={false}
                />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-end gap-2 text-xs text-muted-foreground">
          <span>Less</span>
          <div className="flex gap-0.5">
            {[0.15, 0.35, 0.55, 0.75, 1].map((intensity) => (
              <span
                key={intensity}
                className="size-3 rounded-sm"
                style={{
                  backgroundColor: `hsl(var(--chart-1) / ${intensity})`,
                }}
              />
            ))}
          </div>
          <span>More</span>
        </div>
      </CardContent>
    </Card>
  );
}
