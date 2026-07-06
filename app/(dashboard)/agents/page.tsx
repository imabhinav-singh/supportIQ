import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";

const AGENTS = [
  {
    name: "Priya Nair",
    role: "Senior Support Engineer",
    openTickets: 6,
    status: "Online",
  },
  {
    name: "Marcus Webb",
    role: "Support Engineer",
    openTickets: 9,
    status: "Online",
  },
  {
    name: "Elena Torres",
    role: "Support Engineer",
    openTickets: 3,
    status: "Away",
  },
  {
    name: "Sam Okafor",
    role: "Support Lead",
    openTickets: 4,
    status: "Offline",
  },
];

const STATUS_DOT = {
  Online: "bg-success",
  Away: "bg-warning",
  Offline: "bg-muted-foreground/40",
} as const;

export default function AgentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Agents"
        description="Support team workload and availability."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {AGENTS.map((agent) => (
          <Card key={agent.name}>
            <CardContent className="flex items-center gap-4 p-5">
              <span className="relative flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-medium">
                {agent.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
                <span
                  className={`absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full ring-2 ring-card ${STATUS_DOT[agent.status as keyof typeof STATUS_DOT]}`}
                />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{agent.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {agent.role}
                </p>
              </div>
              <Badge variant="secondary">{agent.openTickets} open</Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
