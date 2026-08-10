export interface KpiMetric {
  label: string;
  value: string;
  delta: number;
  deltaLabel: string;
  trend: "up" | "down";
  /** Whether an "up" trend is good news for this metric (false for e.g. response time). */
  positiveDirection: "up" | "down";
}
