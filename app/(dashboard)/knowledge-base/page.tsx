import { FileText } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { Input } from "@/components/ui/input";

const ARTICLES = [
  { title: "Setting up SSO with Okta", category: "Security", views: "4.2k" },
  { title: "Understanding your invoice", category: "Billing", views: "3.1k" },
  {
    title: "Bulk importing customers via CSV",
    category: "Data",
    views: "2.7k",
  },
  { title: "Configuring webhook retries", category: "API", views: "1.4k" },
  { title: "Managing agent permissions", category: "Admin", views: "980" },
];

export default function KnowledgeBasePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Knowledge Base"
        description="Help center articles your customers and agents rely on."
      />

      <Input
        placeholder="Search articles…"
        className="max-w-sm"
        aria-label="Search knowledge base articles"
      />

      <div className="space-y-2">
        {ARTICLES.map((article) => (
          <Card key={article.title}>
            <CardContent className="flex items-center gap-4 p-4">
              <FileText className="size-4 shrink-0 text-muted-foreground" />
              <p className="flex-1 truncate text-sm font-medium">
                {article.title}
              </p>
              <Badge variant="secondary">{article.category}</Badge>
              <span className="w-14 shrink-0 text-right text-xs text-muted-foreground">
                {article.views} views
              </span>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
