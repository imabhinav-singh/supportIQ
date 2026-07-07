"use client";

import { AiInsightsCard } from "@/features/tickets/detail/components/ai-insights-card";
import { AttachmentsPanel } from "@/features/tickets/detail/components/attachments-panel";
import { ConversationPanel } from "@/features/tickets/detail/components/conversation-panel";
import { CustomerInfoCard } from "@/features/tickets/detail/components/customer-info-card";
import { InternalNotesPanel } from "@/features/tickets/detail/components/internal-notes-panel";
import { TagsCard } from "@/features/tickets/detail/components/tags-card";
import { TicketHeader } from "@/features/tickets/detail/components/ticket-header";
import { TicketPropertiesCard } from "@/features/tickets/detail/components/ticket-properties-card";
import { TimelinePanel } from "@/features/tickets/detail/components/timeline-panel";

export function TicketDetailView() {
  return (
    <div className="space-y-6">
      <TicketHeader />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <ConversationPanel />
          <InternalNotesPanel />
          <AttachmentsPanel />
          <TimelinePanel />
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
