export type InsightCardId =
  | "weekly-summary"
  | "pain-points"
  | "requested-features"
  | "agent-performance"
  | "high-risk-customers"
  | "escalation-prediction";

export type InsightIconName =
  | "calendar-days"
  | "alert-triangle"
  | "lightbulb"
  | "trending-up"
  | "shield-alert"
  | "users";

export interface InsightCard {
  id: InsightCardId;
  title: string;
  description: string;
  /** Resolved to an actual icon component client-side (see `insight-card.tsx`)
   * — kept as a string here so this data can be passed from a Server
   * Component without crossing the RSC boundary with a function/component
   * reference, which Next.js doesn't allow. */
  icon: InsightIconName;
  /** 0–100. How confident the model is in this report. */
  confidence: number;
  generatedAt: string;
  /** Full markdown report body. */
  content: string;
}
