import { notFound } from "next/navigation";

import { MOCK_TICKETS } from "@/features/tickets/data/mock-tickets";
import {
  getTicketDetail,
  TicketDetailProvider,
  TicketDetailView,
} from "@/features/tickets/detail";

interface TicketDetailPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return MOCK_TICKETS.map((ticket) => ({ id: ticket.id }));
}

export default async function TicketDetailPage({
  params,
}: TicketDetailPageProps) {
  const { id } = await params;
  const ticket = getTicketDetail(id);

  if (!ticket) {
    notFound();
  }

  return (
    <TicketDetailProvider initialTicket={ticket}>
      <TicketDetailView />
    </TicketDetailProvider>
  );
}
