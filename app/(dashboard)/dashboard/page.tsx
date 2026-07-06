import { PageHeader } from "@/components/shared/page-header";
import {
  AiInsightsPanel,
  KpiCard,
  KPI_METRICS,
  RecentTicketsTable,
  TicketCategoryChart,
  TicketPriorityChart,
  TicketVolumeChart,
} from "@/features/support-dashboard";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Support dashboard"
        description="Real-time overview of ticket activity, performance, and AI-generated insights."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {KPI_METRICS.map((metric, index) => (
          <KpiCard key={metric.label} metric={metric} index={index} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <TicketVolumeChart />

          <div className="grid gap-6 sm:grid-cols-2">
            <TicketCategoryChart />
            <TicketPriorityChart />
          </div>

          <RecentTicketsTable />
        </div>

        <div className="lg:col-span-1">
          <AiInsightsPanel />
        </div>
      </div>
    </div>
  );
}
