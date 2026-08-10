export interface CsatTrendPoint {
  date: string;
  csat: number;
}

export interface ResponseTimeTrendPoint {
  date: string;
  firstResponseMinutes: number;
  resolutionHours: number;
}

export type SentimentCategory = "Positive" | "Neutral" | "Negative";

export interface SentimentDistributionPoint {
  sentiment: SentimentCategory;
  count: number;
}

export interface HeatmapCell {
  day: string;
  hourLabel: string;
  /** 0-6, used for stable ordering on the Y axis. */
  dayIndex: number;
  /** 0-7, used for stable ordering on the X axis. */
  hourIndex: number;
  value: number;
}
