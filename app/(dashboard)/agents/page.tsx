import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { MOCK_AGENTS, MOCK_TICKETS } from "@/lib/mock-data";

const STATUS_DOT = {
  Online: "bg-success",
  Away: "bg-warning",
  Offline: "bg-muted-foreground/40",
} as const;

const OPEN_STATUSES = new Set(["Open", "In progress", "Waiting"]);

export default function AgentsPage() {
  const openTicketsByAgent = MOCK_TICKETS.reduce<Record<string, number>>(
    (counts, ticket) => {
      if (ticket.agentId && OPEN_STATUSES.has(ticket.status)) {
        counts[ticket.agentId] = (counts[ticket.agentId] ?? 0) + 1;
      }
      return counts;
    },
    {},
  );

  const agents = [...MOCK_AGENTS].sort(
    (a, b) => (openTicketsByAgent[b.id] ?? 0) - (openTicketsByAgent[a.id] ?? 0),
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Agents"
        description={`${agents.length} team members and their current workload.`}
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {agents.map((agent) => (
          <Card key={agent.id}>
            <CardContent className="flex items-center gap-4 p-5">
              <span className="relative flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-medium">
                {agent.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
                <span
                  className={`absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full ring-2 ring-card ${STATUS_DOT[agent.status]}`}
                />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{agent.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {agent.role}
                </p>
              </div>
              <Badge variant="secondary">
                {openTicketsByAgent[agent.id] ?? 0} open
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
