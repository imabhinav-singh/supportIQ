import { hashStringToSeed, mulberry32 } from "@/lib/prng";
import { MOCK_TICKETS } from "@/features/tickets/data/mock-tickets";
import type {
  Attachment,
  InternalNote,
  Message,
  TicketDetail,
  TimelineEvent,
} from "@/features/tickets/detail/types";

const CONTACT_NAMES = [
  "Jamie Chen",
  "Alex Rivera",
  "Morgan Blake",
  "Taylor Brooks",
  "Jordan Kim",
  "Casey Nguyen",
  "Riley Anders",
  "Sam Patel",
];

const TAG_POOL = [
  "billing",
  "sso",
  "bug",
  "vip",
  "escalation",
  "feature-request",
  "integration",
  "onboarding",
  "api",
  "mobile",
];

const ATTACHMENT_NAMES = [
  "screenshot.png",
  "error-log.txt",
  "invoice-june.pdf",
  "console-trace.log",
  "account-export.csv",
];

function minutesAfter(iso: string, minutes: number): string {
  return new Date(new Date(iso).getTime() + minutes * 60_000).toISOString();
}

function fakePhone(rnd: () => number): string {
  const area = 200 + Math.floor(rnd() * 700);
  const mid = 100 + Math.floor(rnd() * 900);
  const last = 1000 + Math.floor(rnd() * 9000);
  return `+1 (${area}) ${mid}-${last}`;
}

let timelineCounter = 0;
function nextTimelineId() {
  timelineCounter += 1;
  return `evt-${timelineCounter}`;
}

/**
 * Builds a full, deterministic `TicketDetail` for a given ticket id by
 * layering realistic mock conversation, notes, attachments, tags, and a
 * timeline on top of the base ticket from `mock-tickets.ts`. Deterministic
 * so server and client render identically (see `lib/prng.ts`).
 */
export function getTicketDetail(id: string): TicketDetail | undefined {
  const ticket = MOCK_TICKETS.find((item) => item.id === id);
  if (!ticket) return undefined;

  const rnd = mulberry32(hashStringToSeed(id));

  const contactName = CONTACT_NAMES[Math.floor(rnd() * CONTACT_NAMES.length)]!;
  const customerInfo = {
    name: contactName,
    email: ticket.customerEmail,
    phone: fakePhone(rnd),
    company: ticket.customer,
  };

  const tagCount = 1 + Math.floor(rnd() * 3);
  const tags = Array.from(
    new Set(
      Array.from(
        { length: tagCount },
        () => TAG_POOL[Math.floor(rnd() * TAG_POOL.length)]!,
      ),
    ),
  );

  const timeline: TimelineEvent[] = [
    {
      id: nextTimelineId(),
      type: "created",
      label: `Ticket created by ${contactName}`,
      actor: contactName,
      timestamp: ticket.createdAt,
    },
  ];

  const messages: Message[] = [
    {
      id: "msg-1",
      author: contactName,
      authorType: "customer",
      body: `Hi team, I'm running into an issue: ${ticket.subject.toLowerCase()}. Could someone take a look? It's affecting our workflow.`,
      createdAt: ticket.createdAt,
    },
  ];

  if (ticket.agent !== "Unassigned") {
    timeline.push({
      id: nextTimelineId(),
      type: "assigned",
      label: `Assigned to ${ticket.agent}`,
      actor: "System",
      timestamp: minutesAfter(ticket.createdAt, 4),
    });

    messages.push({
      id: "msg-2",
      author: ticket.agent,
      authorType: "agent",
      body: "Thanks for reaching out — I'm looking into this now and will follow up shortly with next steps.",
      createdAt: minutesAfter(ticket.createdAt, 18),
    });

    timeline.push({
      id: nextTimelineId(),
      type: "message",
      label: `${ticket.agent} replied`,
      actor: ticket.agent,
      timestamp: minutesAfter(ticket.createdAt, 18),
    });

    if (ticket.status === "Resolved" || ticket.status === "Closed") {
      messages.push({
        id: "msg-3",
        author: contactName,
        authorType: "customer",
        body: "That worked, thank you so much for the quick help!",
        createdAt: minutesAfter(ticket.createdAt, 52),
      });
      timeline.push({
        id: nextTimelineId(),
        type: "status",
        label: `Status changed to ${ticket.status}`,
        actor: ticket.agent,
        timestamp: minutesAfter(ticket.createdAt, 60),
      });
    }
  }

  const internalNotes: InternalNote[] =
    ticket.agent === "Unassigned"
      ? []
      : [
          {
            id: "note-1",
            author: ticket.agent,
            body:
              ticket.priority === "Urgent"
                ? "Escalating internally — this affects a key account and needs a same-day fix."
                : "Reviewed the account history, nothing unusual. Proceeding with standard troubleshooting.",
            createdAt: minutesAfter(ticket.createdAt, 20),
          },
        ];

  const hasAttachment = rnd() > 0.45;
  const attachments: Attachment[] = hasAttachment
    ? [
        {
          id: "att-1",
          name: ATTACHMENT_NAMES[Math.floor(rnd() * ATTACHMENT_NAMES.length)]!,
          size: Math.round((50 + rnd() * 900) * 1024),
          uploadedBy: contactName,
          uploadedAt: minutesAfter(ticket.createdAt, 1),
        },
      ]
    : [];

  if (attachments.length > 0) {
    timeline.push({
      id: nextTimelineId(),
      type: "attachment",
      label: `${contactName} added an attachment`,
      actor: contactName,
      timestamp: attachments[0]!.uploadedAt,
    });
  }

  timeline.sort(
    (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime(),
  );

  return {
    ...ticket,
    customerInfo,
    tags,
    messages,
    internalNotes,
    attachments,
    timeline,
  };
}
