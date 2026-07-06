import { PageHeader } from "@/components/shared/page-header";
import { TicketsDataTable } from "@/features/tickets";

export default function TicketsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Tickets"
        description="Search, filter, and triage support tickets across every customer."
      />
      <TicketsDataTable />
    </div>
  );
}
