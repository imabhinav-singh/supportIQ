"use client";

import { Sparkles } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { PageHeader } from "@/components/shared/page-header";
import { INSIGHT_CARDS, InsightCard } from "@/features/ai-insights";

export default function AiInsightsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Insights"
        description="Automated reports generated from ticket, usage, and billing activity."
      />

      <Alert variant="info">
        <Sparkles />
        <AlertTitle>Insights refresh every 6 hours</AlertTitle>
        <AlertDescription>
          Each report below is generated from the last 30 days of activity.
          Confidence scores reflect how much supporting data backs each finding
          — treat lower-confidence reports as a starting point for
          investigation, not a final answer.
        </AlertDescription>
      </Alert>

      <div className="grid gap-6 lg:grid-cols-2">
        {INSIGHT_CARDS.map((card, index) => (
          <InsightCard key={card.id} card={card} index={index} />
        ))}
      </div>
    </div>
  );
}
