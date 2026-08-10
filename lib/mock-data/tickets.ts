import { hashStringToSeed, mulberry32 } from "@/lib/prng";
import { MOCK_AGENTS } from "@/lib/mock-data/agents";
import { MOCK_CUSTOMERS } from "@/lib/mock-data/customers";
import { TICKET_CATEGORIES, type TicketCategory } from "@/lib/mock-data/types";
import type {
  Ticket,
  TicketPriority,
  TicketStatus,
} from "@/features/tickets/types/ticket.types";

const random = mulberry32(hashStringToSeed("mock-tickets-v1"));

const SUBJECTS_BY_CATEGORY: Record<TicketCategory, string[]> = {
  Billing: [
    "Invoice shows incorrect tax amount",
    "Question about annual billing discount",
    "Duplicate charge on last invoice",
    "Need an updated W-9 for our records",
    "Unable to update payment method",
  ],
  Technical: [
    "Slow load times on the reports page",
    "API rate limit hit during nightly sync",
    "Search results missing recently created records",
    "Dashboard charts fail to render on Safari",
    "Intermittent 500 errors on the export endpoint",
  ],
  Account: [
    "Team member permissions not saving correctly",
    "Cannot invite new teammates to workspace",
    "Need to transfer account ownership",
    "Two-factor authentication codes not arriving",
    "Requesting a data export for compliance audit",
  ],
  "Feature Request": [
    "Feature request: dark mode for mobile app",
    "Would love bulk tagging for tickets",
    "Please add Slack notifications for new tickets",
    "Custom SLA rules per plan would help us a lot",
    "Scheduled CSV exports would save us time",
  ],
  Onboarding: [
    "Onboarding checklist stuck at step 3",
    "Need help configuring role-based access",
    "How do we migrate historical data into the platform",
    "Looking for a walkthrough of the admin settings",
    "Trial is ending soon, need help before we commit",
  ],
  "Bug Report": [
    "Bulk CSV import truncates unicode characters",
    "Cannot export analytics report to PDF",
    "Webhook retries failing for order.completed event",
    "Custom domain SSL certificate expired unexpectedly",
    "Mobile push notifications arriving hours late",
  ],
  Integration: [
    "Integration with Salesforce keeps disconnecting",
    "Zapier webhook payload missing fields",
    "Need help authenticating the REST API",
    "Looking to connect our data warehouse via the API",
    "OAuth token expires too quickly for our integration",
  ],
  Other: [
    "Unable to reset password after SSO migration",
    "General question about your roadmap",
    "Following up on a previous conversation",
    "Requesting a call with our account manager",
    "Feedback on our recent experience",
  ],
};

const PRIORITIES: TicketPriority[] = ["Urgent", "High", "Medium", "Low"];
const PRIORITY_WEIGHTS = [0.1, 0.25, 0.4, 0.25];

const STATUSES: TicketStatus[] = [
  "Open",
  "In progress",
  "Waiting",
  "Resolved",
  "Closed",
];
const STATUS_WEIGHTS = [0.18, 0.17, 0.13, 0.28, 0.24];

const CATEGORY_ACTIONS: Record<TicketCategory, string> = {
  Billing:
    "Loop in billing to verify the invoice and issue a correction if needed.",
  Technical:
    "Reproduce the issue in staging and check recent deploys for regressions.",
  Account:
    "Verify account permissions and confirm the requested change with an admin.",
  "Feature Request":
    "Log this in the roadmap tracker and follow up once prioritized.",
  Onboarding: "Offer a short onboarding call to unblock the customer quickly.",
  "Bug Report":
    "File a bug ticket with engineering and provide a workaround if one exists.",
  Integration:
    "Check the integration logs and confirm API credentials are valid.",
  Other: "Clarify the request with the customer before routing further.",
};

function weightedPick<T>(items: T[], weights: number[]): T {
  const roll = random();
  let cumulative = 0;
  for (let i = 0; i < items.length; i += 1) {
    cumulative += weights[i]!;
    if (roll <= cumulative) return items[i]!;
  }
  return items[items.length - 1]!;
}

function pick<T>(items: readonly T[]): T {
  return items[Math.floor(random() * items.length)]!;
}

function sentimentTone(score: number): "frustrated" | "neutral" | "positive" {
  if (score <= -25) return "frustrated";
  if (score >= 25) return "positive";
  return "neutral";
}

function buildAiSummary(params: {
  customerName: string;
  subject: string;
  category: TicketCategory;
  priority: TicketPriority;
  sentimentScore: number;
}): string {
  const tone = sentimentTone(params.sentimentScore);
  const tonePhrase =
    tone === "frustrated"
      ? "the customer's tone reads as frustrated"
      : tone === "positive"
        ? "the customer's tone reads as calm and cooperative"
        : "the customer's tone reads as neutral";

  return `${params.customerName} reported a ${params.category.toLowerCase()} issue: "${params.subject}". Classified as ${params.priority.toLowerCase()} priority; ${tonePhrase}. ${CATEGORY_ACTIONS[params.category]}`;
}

const TICKET_COUNT = 250;
const NOW = new Date("2026-07-09T12:00:00.000Z").getTime();
const NINETY_DAYS_MINUTES = 90 * 24 * 60;

const UNASSIGNED_CHANCE = 0.12;

export const MOCK_TICKETS: Ticket[] = Array.from(
  { length: TICKET_COUNT },
  (_, index) => {
    const customer = pick(MOCK_CUSTOMERS);
    const isUnassigned = random() < UNASSIGNED_CHANCE;
    const agent = isUnassigned ? null : pick(MOCK_AGENTS);

    const category = pick(TICKET_CATEGORIES);
    const priority = weightedPick(PRIORITIES, PRIORITY_WEIGHTS);
    const status = weightedPick(STATUSES, STATUS_WEIGHTS);
    const subject = pick(SUBJECTS_BY_CATEGORY[category]);

    // Dates spread uniformly across the last 90 days.
    const minutesAgo = Math.floor(random() * NINETY_DAYS_MINUTES);
    const createdAt = new Date(NOW - minutesAgo * 60_000).toISOString();

    // Resolved/closed tickets skew positive; urgent/high skew negative.
    const baseSentiment =
      status === "Resolved" || status === "Closed"
        ? 30
        : priority === "Urgent"
          ? -45
          : priority === "High"
            ? -15
            : 5;
    const sentimentScore = Math.max(
      -100,
      Math.min(100, Math.round(baseSentiment + (random() * 90 - 45))),
    );

    const aiSummary = buildAiSummary({
      customerName: customer.name,
      subject,
      category,
      priority,
      sentimentScore,
    });

    return {
      id: `TCK-${3000 - index}`,
      subject,
      customerId: customer.id,
      customer: customer.name,
      customerEmail: customer.email,
      category,
      priority,
      status,
      agentId: agent?.id ?? null,
      agent: agent?.name ?? "Unassigned",
      createdAt,
      sentimentScore,
      aiSummary,
    } satisfies Ticket;
  },
);
