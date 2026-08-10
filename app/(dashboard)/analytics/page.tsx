import { KpiCard } from "@/components/shared/kpi-card";
import { PageHeader } from "@/components/shared/page-header";
import {
  ANALYTICS_KPIS,
  CsatTrendChart,
  ResponseTimeChart,
  SentimentDistributionChart,
  TicketHeatmapChart,
} from "@/features/analytics";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics"
        description="Support performance, satisfaction, and ticket activity over time."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {ANALYTICS_KPIS.map((metric, index) => (
          <KpiCard key={metric.label} metric={metric} index={index} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <CsatTrendChart />
        <ResponseTimeChart />
        <SentimentDistributionChart />
        <TicketHeatmapChart />
      </div>
    </div>
  );
}
