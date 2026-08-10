import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MOCK_TICKETS } from "@/features/tickets/data/mock-tickets";
import {
  PRIORITY_BADGE_VARIANT,
  STATUS_BADGE_VARIANT,
} from "@/features/tickets/lib/badge-variants";
import { formatDateTime } from "@/utils/formatters";

const RECENT_TICKET_COUNT = 6;

export function RecentTicketsTable() {
  const recentTickets = [...MOCK_TICKETS]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, RECENT_TICKET_COUNT);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent tickets</CardTitle>
        <CardDescription>Latest activity across all queues</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Ticket</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Agent</TableHead>
              <TableHead className="text-right">Created</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentTickets.map((ticket) => (
              <TableRow key={ticket.id}>
                <TableCell>
                  <p className="max-w-64 truncate font-medium">
                    {ticket.subject}
                  </p>
                  <p className="text-xs text-muted-foreground">{ticket.id}</p>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {ticket.customer}
                </TableCell>
                <TableCell>
                  <Badge variant={PRIORITY_BADGE_VARIANT[ticket.priority]}>
                    {ticket.priority}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={STATUS_BADGE_VARIANT[ticket.status]}>
                    {ticket.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {ticket.agent}
                </TableCell>
                <TableCell className="text-right text-xs text-muted-foreground">
                  {formatDateTime(ticket.createdAt)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
