import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/shared/page-header";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const TICKETS = [
  {
    id: "TCK-2481",
    subject: "Cannot export invoices to CSV",
    customer: "Kestrel Logistics",
    priority: "High",
    status: "Open",
  },
  {
    id: "TCK-2480",
    subject: "SSO login redirect loop",
    customer: "Acme Robotics",
    priority: "Urgent",
    status: "In progress",
  },
  {
    id: "TCK-2479",
    subject: "Feature request: bulk tagging",
    customer: "Nova Analytics",
    priority: "Low",
    status: "Open",
  },
  {
    id: "TCK-2477",
    subject: "Webhook retries failing silently",
    customer: "Solstice Media",
    priority: "High",
    status: "Resolved",
  },
];

const PRIORITY_VARIANT = {
  Urgent: "destructive",
  High: "warning",
  Low: "secondary",
} as const;

const STATUS_VARIANT = {
  Open: "default",
  "In progress": "accent",
  Resolved: "success",
} as const;

export default function TicketsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Tickets"
        description="Support requests across every customer, newest first."
      />
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Ticket</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {TICKETS.map((ticket) => (
            <TableRow key={ticket.id}>
              <TableCell>
                <p className="font-medium">{ticket.subject}</p>
                <p className="text-xs text-muted-foreground">{ticket.id}</p>
              </TableCell>
              <TableCell className="text-muted-foreground">
                {ticket.customer}
              </TableCell>
              <TableCell>
                <Badge
                  variant={
                    PRIORITY_VARIANT[
                      ticket.priority as keyof typeof PRIORITY_VARIANT
                    ] ?? "outline"
                  }
                >
                  {ticket.priority}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge
                  variant={
                    STATUS_VARIANT[
                      ticket.status as keyof typeof STATUS_VARIANT
                    ] ?? "outline"
                  }
                >
                  {ticket.status}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
