import { Sparkles } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";

const INSIGHTS = [
  {
    title: "Ticket volume trending up in Billing",
    detail:
      "Billing-tagged tickets are up 34% week over week, mostly related to the new invoicing flow.",
    confidence: "High confidence",
  },
  {
    title: "3 customers show early churn signals",
    detail:
      "Login frequency dropped over 40% in the last 14 days for Kestrel Logistics, Solstice Media, and 1 other account.",
    confidence: "Medium confidence",
  },
  {
    title: "Suggested macro for SSO issues",
    detail:
      "78% of recent SSO tickets were resolved with the same three steps — consider turning this into a saved reply.",
    confidence: "High confidence",
  },
];

export default function AiInsightsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Insights"
        description="Patterns surfaced automatically from tickets, usage, and billing data."
      />

      <Alert variant="info">
        <Sparkles />
        <AlertTitle>Insights refresh every 6 hours</AlertTitle>
        <AlertDescription>
          Based on the last 30 days of ticket, product, and billing activity.
        </AlertDescription>
      </Alert>

      <div className="grid gap-4 lg:grid-cols-2">
        {INSIGHTS.map((insight) => (
          <Card key={insight.title}>
            <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0">
              <CardTitle className="text-base">{insight.title}</CardTitle>
              <Badge variant="accent" className="shrink-0">
                {insight.confidence}
              </Badge>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              {insight.detail}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
