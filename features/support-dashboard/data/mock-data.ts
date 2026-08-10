import type {
  AiInsight,
  KpiMetric,
  TicketCategoryPoint,
  TicketPriorityPoint,
  TicketVolumePoint,
} from "@/features/support-dashboard/types/dashboard.types";

export const KPI_METRICS: KpiMetric[] = [
  {
    label: "Total Tickets",
    value: "1,284",
    delta: 4.2,
    deltaLabel: "vs last week",
    trend: "up",
    positiveDirection: "down",
  },
  {
    label: "Resolved Today",
    value: "96",
    delta: 12.8,
    deltaLabel: "vs yesterday",
    trend: "up",
    positiveDirection: "up",
  },
  {
    label: "Avg. Response Time",
    value: "12m 34s",
    delta: 18.3,
    deltaLabel: "vs last week",
    trend: "down",
    positiveDirection: "down",
  },
  {
    label: "Customer Satisfaction",
    value: "94.6%",
    delta: 1.4,
    deltaLabel: "vs last month",
    trend: "up",
    positiveDirection: "up",
  },
];

export const TICKET_VOLUME: TicketVolumePoint[] = [
  { date: "Jun 22", received: 142, resolved: 128 },
  { date: "Jun 23", received: 138, resolved: 131 },
  { date: "Jun 24", received: 151, resolved: 140 },
  { date: "Jun 25", received: 165, resolved: 149 },
  { date: "Jun 26", received: 158, resolved: 152 },
  { date: "Jun 27", received: 121, resolved: 130 },
  { date: "Jun 28", received: 109, resolved: 118 },
  { date: "Jun 29", received: 147, resolved: 133 },
  { date: "Jun 30", received: 172, resolved: 151 },
  { date: "Jul 01", received: 180, resolved: 162 },
  { date: "Jul 02", received: 168, resolved: 171 },
  { date: "Jul 03", received: 155, resolved: 160 },
  { date: "Jul 04", received: 132, resolved: 141 },
  { date: "Jul 05", received: 96, resolved: 96 },
];

export const TICKET_CATEGORIES: TicketCategoryPoint[] = [
  { category: "Billing", count: 342 },
  { category: "Technical", count: 458 },
  { category: "Account", count: 201 },
  { category: "Feature request", count: 129 },
  { category: "Onboarding", count: 96 },
  { category: "Other", count: 58 },
];

export const TICKET_PRIORITIES: TicketPriorityPoint[] = [
  { priority: "Urgent", count: 64 },
  { priority: "High", count: 218 },
  { priority: "Medium", count: 512 },
  { priority: "Low", count: 490 },
];

export const AI_INSIGHTS: AiInsight[] = [
  {
    id: "insight-1",
    title: "Response times improving",
    detail:
      "Average first response time dropped 18% this week after the new routing rules went live.",
    tone: "positive",
  },
  {
    id: "insight-2",
    title: "Billing tickets trending up",
    detail:
      "Billing-related tickets are up 34% week over week, mostly tied to the new invoicing flow.",
    tone: "warning",
  },
  {
    id: "insight-3",
    title: "3 tickets flagged for escalation",
    detail:
      "TCK-2487, TCK-2484, and TCK-2479 have been open past SLA and may need a senior agent.",
    tone: "warning",
  },
  {
    id: "insight-4",
    title: "Suggested reply available",
    detail:
      "78% of recent SSO tickets were resolved with the same steps — a saved reply draft is ready to review.",
    tone: "neutral",
  },
  {
    id: "insight-5",
    title: "CSAT holding steady",
    detail:
      "Customer satisfaction is at 94.6%, consistent with last month despite higher ticket volume.",
    tone: "positive",
  },
];
