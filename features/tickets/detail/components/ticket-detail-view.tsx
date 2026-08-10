"use client";

import { AiInsightsCard } from "@/features/tickets/detail/components/ai-insights-card";
import { AttachmentsCard } from "@/features/tickets/detail/components/attachments-card";
import { ConversationCard } from "@/features/tickets/detail/components/conversation-card";
import { CustomerInfoCard } from "@/features/tickets/detail/components/customer-info-card";
import { InternalNotesCard } from "@/features/tickets/detail/components/internal-notes-card";
import { TagsCard } from "@/features/tickets/detail/components/tags-card";
import { TicketHeader } from "@/features/tickets/detail/components/ticket-header";
import { TicketPropertiesCard } from "@/features/tickets/detail/components/ticket-properties-card";
import { TimelineCard } from "@/features/tickets/detail/components/timeline-card";

export function TicketDetailView() {
  return (
    <div className="space-y-6">
      <TicketHeader />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <ConversationCard />
          <InternalNotesCard />
          <AttachmentsCard />
          <TimelineCard />
        </div>

        <div className="space-y-6 lg:col-span-1">
          <TicketPropertiesCard />
          <CustomerInfoCard />
          <TagsCard />
          <AiInsightsCard />
        </div>
      </div>
    </div>
  );
}
