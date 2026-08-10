import type { LucideIcon } from "lucide-react";

export type InsightCardId =
  | "weekly-summary"
  | "pain-points"
  | "requested-features"
  | "agent-performance"
  | "high-risk-customers"
  | "escalation-prediction";

export interface InsightCard {
  id: InsightCardId;
  title: string;
  description: string;
  icon: LucideIcon;
  /** 0–100. How confident the model is in this report. */
  confidence: number;
  generatedAt: string;
  /** Full markdown report body. */
  content: string;
}
