import {
  AlertTriangle,
  CalendarDays,
  Lightbulb,
  ShieldAlert,
  TrendingUp,
  Users,
} from "lucide-react";

import type { InsightCard } from "@/features/ai-insights/types/insight.types";

export const INSIGHT_CARDS: InsightCard[] = [
  {
    id: "weekly-summary",
    title: "Weekly Summary",
    description: "A high-level recap of support activity for the past 7 days.",
    icon: CalendarDays,
    confidence: 92,
    generatedAt: "2026-07-08T07:00:00.000Z",
    content: `Support handled **1,284 tickets** this week, up 4.2% from last week, while the team held **average CSAT at 94.6%** despite the higher volume.

## Key findings

- **Response times improved.** Average first response dropped to 12m 34s (-18.3%), largely from the new auto-routing rules that went live Monday.
- **Billing tickets spiked mid-week.** A pricing page change on Wednesday drove a 34% increase in billing-related tickets, concentrated around the annual-plan upgrade flow.
- **Resolution time held steady** at 5h 12m even with the billing spike, suggesting the team absorbed the extra load without a backlog forming.

## Recommendation

Monitor the billing spike through early next week — if it doesn't taper off, consider a temporary FAQ banner on the pricing page to deflect repeat questions before they become tickets.`,
  },
  {
    id: "pain-points",
    title: "Customer Pain Points",
    description: "Recurring themes surfaced from ticket content this month.",
    icon: AlertTriangle,
    confidence: 87,
    generatedAt: "2026-07-08T07:00:00.000Z",
    content: `Analyzing 1,842 tickets from the last 30 days, three pain points account for **over half of all negative-sentiment conversations**.

## Top pain points

1. **SSO login friction (23% of negative tickets).** Customers on the Enterprise plan repeatedly report being redirected in a loop after the recent SSO migration.
2. **Invoice line-item confusion (18%).** Several customers don't understand why tax is itemized separately from the subscription line — this alone generated 40+ tickets.
3. **Slow report exports (11%).** Exports over 10,000 rows regularly time out, and customers rarely realize a smaller date range would fix it.

> "I've had to reset my SSO connection three times this month — it's starting to feel like it's broken by design." — paraphrased from a recurring Enterprise complaint

## Recommendation

The SSO issue is the highest-leverage fix: it's concentrated in a small number of high-value accounts and has a clear technical root cause already flagged in TCK-2487.`,
  },
  {
    id: "requested-features",
    title: "Top Requested Features",
    description:
      "Feature requests mentioned across tickets, ranked by frequency.",
    icon: Lightbulb,
    confidence: 81,
    generatedAt: "2026-07-08T07:00:00.000Z",
    content: `Customers mentioned a specific feature request in **312 tickets** this quarter. Here's what came up most.

| Feature | Mentions | Trend |
| --- | --- | --- |
| Bulk tagging for tickets | 68 | Up 22% |
| Dark mode (mobile app) | 54 | Up 9% |
| Slack notifications | 41 | Flat |
| Custom SLA rules per plan | 33 | Up 15% |
| CSV export scheduling | 29 | Up 31% |

## What's notable

- **CSV export scheduling** is a smaller volume request but growing fastest — it's disproportionately requested by accounts on the Enterprise plan, which makes it worth weighting more heavily than raw count suggests.
- **Bulk tagging** remains the single most-requested feature for the third consecutive month and has no reasonable workaround today.

## Recommendation

Bulk tagging and export scheduling both look like strong candidates for next quarter's roadmap — they're high-frequency, high-value-account requests with no existing workaround.`,
  },
  {
    id: "agent-performance",
    title: "Agent Performance Suggestions",
    description: "Coaching opportunities based on resolution patterns.",
    icon: TrendingUp,
    confidence: 76,
    generatedAt: "2026-07-08T07:00:00.000Z",
    content: `Looking at resolution time, reopen rate, and CSAT across the team, most agents are performing well — a few patterns stand out for coaching.

## Observations

- **Marcus Webb** has the fastest first response time on the team (avg. 8m) but a reopen rate 2.1x the team average — replies may be landing before fully resolving the underlying issue.
- **Elena Torres** consistently gets the highest CSAT on billing tickets specifically (98.2%) — her reply templates for billing disputes could be worth sharing with the rest of the team.
- **Priya Nair** is handling a disproportionate share of Urgent-priority tickets (34% of her queue vs. 18% team average), which may be contributing to slightly longer resolution times on her Medium-priority tickets.

## Suggested actions

- Pair Marcus with Elena for a short session on billing-ticket templates to reduce reopens.
- Consider rebalancing Urgent-priority routing so it's not concentrated on Priya alone.

*This suggestion is based on a 30-day sample and should be read as a starting point for a conversation, not a performance judgment.*`,
  },
  {
    id: "high-risk-customers",
    title: "High-Risk Customers",
    description:
      "Accounts showing early signals of dissatisfaction or churn risk.",
    icon: ShieldAlert,
    confidence: 71,
    generatedAt: "2026-07-08T07:00:00.000Z",
    content: `Three accounts show multiple churn-risk signals at once — worth a proactive check-in this week.

## Flagged accounts

- **Kestrel Logistics** — 3 open tickets past SLA, login frequency down 44% over 14 days, and a past-due invoice. Highest combined risk score this month.
- **Solstice Media** — sentiment across their last 4 tickets has trended steadily negative, and their contract renews in 3 weeks.
- **Bright Path Studio** — still on a trial plan 18 days in with no upgrade activity and 2 unresolved onboarding tickets.

## Why these three

Each combines at least two independent signals (usage drop, sentiment trend, billing issue, or stalled onboarding) rather than just one, which historically correlates much more strongly with churn than any single signal alone.

## Recommendation

Route Kestrel Logistics to a senior CSM this week given the renewal risk and SLA breaches — the other two are lower urgency but worth a lightweight check-in email.`,
  },
  {
    id: "escalation-prediction",
    title: "Escalation Prediction",
    description:
      "Open tickets flagged as likely to escalate in the next 48 hours.",
    icon: Users,
    confidence: 68,
    generatedAt: "2026-07-08T07:00:00.000Z",
    content: `Based on reply cadence, sentiment trajectory, and account tier, **4 open tickets** are flagged as likely to escalate if not addressed soon.

## Flagged tickets

- **TCK-2487** (Acme Robotics, Urgent) — customer sentiment has dropped across 3 consecutive replies; SSO issue remains unresolved after 2 days.
- **TCK-2484** (Kestrel Logistics, High) — third follow-up from the customer with no agent reply in 6 hours; account is already flagged as high-risk.
- **TCK-2479** (unassigned) — sat unassigned for 14 hours with an Urgent tag; no agent has claimed it yet.
- **TCK-2491** (Nova Analytics, Medium) — customer explicitly mentioned "considering other options" in their last message.

## Model basis

This prediction weighs **reply gaps, sentiment delta between messages, priority, and account tier** — it's tuned to favor catching true escalations early, which means it will occasionally flag a ticket that resolves fine on its own.

## Recommendation

TCK-2479 is the easiest win — it just needs to be claimed. The other three warrant a direct check from a senior agent today rather than waiting for the next reply in queue.`,
  },
];
