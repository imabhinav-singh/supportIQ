import { mulberry32 } from "@/lib/prng";
import type {
  CsatTrendPoint,
  HeatmapCell,
  ResponseTimeTrendPoint,
  SentimentDistributionPoint,
} from "@/features/analytics/types/analytics.types";
import type { KpiMetric } from "@/types/kpi.types";

const random = mulberry32(20260708);

export const ANALYTICS_KPIS: KpiMetric[] = [
  {
    label: "CSAT Score",
    value: "94.6%",
    delta: 1.4,
    deltaLabel: "vs last month",
    trend: "up",
    positiveDirection: "up",
  },
  {
    label: "NPS",
    value: "+58",
    delta: 6.2,
    deltaLabel: "vs last quarter",
    trend: "up",
    positiveDirection: "up",
  },
  {
    label: "Resolution Time",
    value: "5h 12m",
    delta: 9.1,
    deltaLabel: "vs last month",
    trend: "down",
    positiveDirection: "down",
  },
  {
    label: "First Response Time",
    value: "12m 34s",
    delta: 18.3,
    deltaLabel: "vs last week",
    trend: "down",
    positiveDirection: "down",
  },
  {
    label: "Average Messages",
    value: "4.2",
    delta: 2.8,
    deltaLabel: "per ticket, vs last month",
    trend: "up",
    positiveDirection: "down",
  },
];

const DATES = [
  "Jun 25",
  "Jun 26",
  "Jun 27",
  "Jun 28",
  "Jun 29",
  "Jun 30",
  "Jul 01",
  "Jul 02",
  "Jul 03",
  "Jul 04",
  "Jul 05",
  "Jul 06",
  "Jul 07",
  "Jul 08",
];

export const CSAT_TREND: CsatTrendPoint[] = DATES.map((date, index) => ({
  date,
  csat: Math.round((91 + Math.sin(index / 2.2) * 2.5 + random() * 2) * 10) / 10,
}));

export const RESPONSE_TIME_TREND: ResponseTimeTrendPoint[] = DATES.map(
  (date, index) => ({
    date,
    firstResponseMinutes: Math.round(
      16 - index * 0.25 + Math.sin(index / 3) * 1.5 + random() * 1.5,
    ),
    resolutionHours:
      Math.round(
        (6.5 - index * 0.09 + Math.cos(index / 3) * 0.6 + random() * 0.5) * 10,
      ) / 10,
  }),
);

export const SENTIMENT_DISTRIBUTION: SentimentDistributionPoint[] = [
  { sentiment: "Positive", count: 742 },
  { sentiment: "Neutral", count: 398 },
  { sentiment: "Negative", count: 144 },
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const HOUR_BUCKETS = ["12am", "3am", "6am", "9am", "12pm", "3pm", "6pm", "9pm"];

export const TICKET_HEATMAP: HeatmapCell[] = DAYS.flatMap((day, dayIndex) =>
  HOUR_BUCKETS.map((hourLabel, hourIndex) => {
    const isWeekend = dayIndex >= 5;
    // Business-hours buckets (9am–6pm) are indices 3, 4, 5.
    const isBusinessHours = hourIndex >= 3 && hourIndex <= 5;
    const base = isWeekend ? 4 : 10;
    const businessBoost = !isWeekend && isBusinessHours ? 22 : 0;
    const value = Math.max(1, Math.round(base + businessBoost + random() * 8));

    return { day, hourLabel, dayIndex, hourIndex, value };
  }),
);
