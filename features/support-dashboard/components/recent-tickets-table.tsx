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
import { RECENT_TICKETS } from "@/features/support-dashboard/data/mock-data";
import type {
  TicketPriority,
  TicketStatus,
} from "@/features/support-dashboard/types/dashboard.types";

const PRIORITY_VARIANT: Record<
  TicketPriority,
  "destructive" | "warning" | "default" | "secondary"
> = {
  Urgent: "destructive",
  High: "warning",
  Medium: "default",
  Low: "secondary",
};

const STATUS_VARIANT: Record<
  TicketStatus,
  "default" | "accent" | "secondary" | "success"
> = {
  Open: "default",
  "In progress": "accent",
  Waiting: "secondary",
  Resolved: "success",
};

export function RecentTicketsTable() {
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
              <TableHead className="text-right">Updated</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {RECENT_TICKETS.map((ticket) => (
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
                  <Badge variant={PRIORITY_VARIANT[ticket.priority]}>
                    {ticket.priority}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={STATUS_VARIANT[ticket.status]}>
                    {ticket.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {ticket.agent}
                </TableCell>
                <TableCell className="text-right text-xs text-muted-foreground">
                  {ticket.updatedAgo}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
