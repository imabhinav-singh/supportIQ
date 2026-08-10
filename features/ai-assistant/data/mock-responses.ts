import { MOCK_TICKETS } from "@/features/tickets/data/mock-tickets";

export const SUGGESTED_PROMPTS = [
  "Show unresolved tickets.",
  "Which customers are unhappy?",
  "Summarize today's support.",
];

const UNRESOLVED_STATUSES = new Set(["Open", "In progress", "Waiting"]);

function buildUnresolvedTicketsResponse(): string {
  const unresolved = MOCK_TICKETS.filter((ticket) =>
    UNRESOLVED_STATUSES.has(ticket.status),
  )
    .sort((a, b) =>
      a.priority === b.priority ? 0 : a.priority === "Urgent" ? -1 : 1,
    )
    .slice(0, 6);

  const rows = unresolved
    .map(
      (ticket) =>
        `| ${ticket.id} | ${ticket.subject.slice(0, 42)}${ticket.subject.length > 42 ? "…" : ""} | ${ticket.priority} | ${ticket.status} | ${ticket.agent} |`,
    )
    .join("\n");

  return `There are **${MOCK_TICKETS.filter((t) => UNRESOLVED_STATUSES.has(t.status)).length} unresolved tickets** right now. Here are the highest-priority ones:

| Ticket | Subject | Priority | Status | Agent |
| --- | --- | --- | --- | --- |
${rows}

Want me to draft a reply for any of these, or filter by a specific agent?`;
}

function buildUnhappyCustomersResponse(): string {
  const negative = MOCK_TICKETS.filter((ticket) => ticket.sentimentScore <= -25)
    .sort((a, b) => a.sentimentScore - b.sentimentScore)
    .slice(0, 5);

  const uniqueCustomers = Array.from(new Set(negative.map((t) => t.customer)));

  const list = negative
    .map(
      (ticket) =>
        `- **${ticket.customer}** — "${ticket.subject}" (sentiment ${ticket.sentimentScore}, ${ticket.status.toLowerCase()})`,
    )
    .join("\n");

  return `Based on ticket sentiment, **${uniqueCustomers.length} customers** show clearly negative sentiment right now:

${list}

Two of these (Kestrel Logistics, Solstice Media) also show usage decline this month, which historically correlates with churn risk. Want me to open the High-Risk Customers report for more detail?`;
}

function buildDailySummaryResponse(): string {
  const total = MOCK_TICKETS.length;
  const resolvedToday = MOCK_TICKETS.filter(
    (t) => t.status === "Resolved",
  ).length;
  const urgent = MOCK_TICKETS.filter((t) => t.priority === "Urgent").length;

  return `## Today's support summary

- **${total} tickets** in the system, **${resolvedToday} resolved** so far.
- **${urgent} tickets** are marked Urgent and should be checked first.
- Average sentiment is holding steady — no major negative spikes today.
- Billing continues to be the most active category this week.

\`\`\`
Tickets:     ${total}
Resolved:    ${resolvedToday}
Urgent:      ${urgent}
\`\`\`

Want a deeper breakdown by agent or by category?`;
}

const FALLBACK_RESPONSE = `I can help with things like:

- **"Show unresolved tickets."** — a prioritized list of what's still open
- **"Which customers are unhappy?"** — accounts with negative sentiment right now
- **"Summarize today's support."** — a quick daily rollup

Try one of those, or ask me something more specific about a ticket, customer, or agent.`;

export function getMockAssistantResponse(userMessage: string): string {
  const query = userMessage.toLowerCase();

  if (
    query.includes("unresolved") ||
    (query.includes("open") && query.includes("ticket"))
  ) {
    return buildUnresolvedTicketsResponse();
  }

  if (
    query.includes("unhappy") ||
    query.includes("churn") ||
    query.includes("risk")
  ) {
    return buildUnhappyCustomersResponse();
  }

  if (
    query.includes("summar") &&
    (query.includes("today") || query.includes("support"))
  ) {
    return buildDailySummaryResponse();
  }

  return FALLBACK_RESPONSE;
}
