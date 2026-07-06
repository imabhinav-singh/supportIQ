import type {
  Ticket,
  TicketPriority,
  TicketStatus,
} from "@/features/tickets/types/ticket.types";

// Deterministic PRNG (mulberry32) so the mock dataset is identical on the
// server and the client — using Math.random() here would cause a
// hydration mismatch since server and client processes seed differently.
function mulberry32(seed: number) {
  return function random() {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const random = mulberry32(20260706);

const CUSTOMERS = [
  "Acme Robotics",
  "Nova Analytics",
  "Bright Path Studio",
  "Kestrel Logistics",
  "Solstice Media",
  "Harbor & Vine",
  "Cascade Freight",
  "Meridian Health",
  "Pinnacle Foods",
  "Vantage Legal",
];

const SUBJECTS = [
  "Unable to reset password after SSO migration",
  "Invoice shows incorrect tax amount",
  "Feature request: dark mode for mobile app",
  "Webhook retries failing for order.completed event",
  "Bulk CSV import truncates unicode characters",
  "Cannot export analytics report to PDF",
  "Team member permissions not saving correctly",
  "Question about annual billing discount",
  "API rate limit hit during nightly sync",
  "Two-factor authentication codes not arriving",
  "Duplicate charge on last invoice",
  "Slow load times on the reports page",
  "Integration with Salesforce keeps disconnecting",
  "Requesting a data export for compliance audit",
  "Onboarding checklist stuck at step 3",
  "Cannot invite new teammates to workspace",
  "Custom domain SSL certificate expired",
  "Mobile push notifications arriving late",
  "Need help configuring role-based access",
  "Search results missing recently created records",
];

const AGENTS = [
  "Priya Nair",
  "Marcus Webb",
  "Elena Torres",
  "Sam Okafor",
  "Unassigned",
];

const PRIORITIES: TicketPriority[] = ["Urgent", "High", "Medium", "Low"];
const PRIORITY_WEIGHTS = [0.08, 0.22, 0.42, 0.28];

const STATUSES: TicketStatus[] = [
  "Open",
  "In progress",
  "Waiting",
  "Resolved",
  "Closed",
];
const STATUS_WEIGHTS = [0.22, 0.2, 0.13, 0.25, 0.2];

function weightedPick<T>(items: T[], weights: number[]): T {
  const roll = random();
  let cumulative = 0;
  for (let i = 0; i < items.length; i += 1) {
    cumulative += weights[i]!;
    if (roll <= cumulative) return items[i]!;
  }
  return items[items.length - 1]!;
}

function pick<T>(items: T[]): T {
  return items[Math.floor(random() * items.length)]!;
}

const TICKET_COUNT = 46;
const NOW = new Date("2026-07-06T09:00:00.000Z").getTime();

export const MOCK_TICKETS: Ticket[] = Array.from(
  { length: TICKET_COUNT },
  (_, index) => {
    const priority = weightedPick(PRIORITIES, PRIORITY_WEIGHTS);
    const status = weightedPick(STATUSES, STATUS_WEIGHTS);
    const customer = pick(CUSTOMERS);
    const minutesAgo = Math.floor(random() * 60 * 24 * 21); // up to 3 weeks ago
    const createdAt = new Date(NOW - minutesAgo * 60_000).toISOString();

    // Resolved/closed tickets skew toward a happier customer; open/urgent
    // tickets skew toward a more frustrated one.
    const baseSentiment =
      status === "Resolved" || status === "Closed"
        ? 35
        : priority === "Urgent"
          ? -40
          : priority === "High"
            ? -10
            : 10;
    const sentimentScore = Math.max(
      -100,
      Math.min(100, Math.round(baseSentiment + (random() * 80 - 40))),
    );

    return {
      id: `TCK-${2500 - index}`,
      subject: pick(SUBJECTS),
      customer,
      customerEmail: `billing@${customer.toLowerCase().replace(/[^a-z]/g, "")}.com`,
      priority,
      status,
      agent: pick(AGENTS),
      createdAt,
      sentimentScore,
    } satisfies Ticket;
  },
);

export const AGENT_OPTIONS = AGENTS;
export const PRIORITY_OPTIONS = PRIORITIES;
export const STATUS_OPTIONS = STATUSES;
