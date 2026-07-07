import { getSentimentTone } from "@/features/tickets/lib/sentiment";
import type { Ticket } from "@/features/tickets/types/ticket.types";

/** Mock "AI-generated" ticket summary — deterministic, template-based. */
export function buildTicketSummary(ticket: Ticket): string[] {
  const tone = getSentimentTone(ticket.sentimentScore);
  const toneLine =
    tone === "negative"
      ? "The customer sounds frustrated — prioritize a fast, empathetic response."
      : tone === "positive"
        ? "The customer's tone is calm and cooperative."
        : "The customer's tone is neutral so far.";

  return [
    `${ticket.customer} reported an issue related to "${ticket.subject}". Based on similar past tickets, this is most likely a ${ticket.priority.toLowerCase()}-priority issue that typically takes 1–2 replies to resolve.`,
    toneLine,
    ticket.agent === "Unassigned"
      ? "This ticket is currently unassigned — consider routing it to an available agent."
      : `${ticket.agent} is currently assigned and has handled similar tickets before.`,
  ];
}

/** Mock "AI-generated" suggested reply, ready to edit before sending. */
export function buildSuggestedReply(ticket: Ticket): string {
  const firstName = ticket.customer.split(" ")[0];
  const tone = getSentimentTone(ticket.sentimentScore);

  const opener =
    tone === "negative"
      ? `Hi ${firstName}, I'm really sorry for the trouble this has caused —`
      : `Hi ${firstName}, thanks for reaching out —`;

  return `${opener} I've looked into "${ticket.subject.toLowerCase()}" and wanted to share an update. We're actively working on this and expect to have a resolution shortly. In the meantime, could you confirm which browser and account email you're using so we can double-check on our end? Appreciate your patience.`;
}
