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
import { MOCK_CUSTOMERS, MOCK_TICKETS } from "@/lib/mock-data";

function healthVariant(score: number): "success" | "secondary" | "warning" {
  if (score >= 70) return "success";
  if (score >= 45) return "secondary";
  return "warning";
}

function healthLabel(score: number): string {
  if (score >= 70) return "Healthy";
  if (score >= 45) return "Watch";
  return "At risk";
}

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(iso));
}

export default function CustomersPage() {
  const ticketCountByCustomer = MOCK_TICKETS.reduce<Record<string, number>>(
    (counts, ticket) => {
      counts[ticket.customerId] = (counts[ticket.customerId] ?? 0) + 1;
      return counts;
    },
    {},
  );

  const customers = [...MOCK_CUSTOMERS].sort((a, b) =>
    a.name.localeCompare(b.name),
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customers"
        description={`${customers.length} accounts across every plan.`}
      />
      <Table containerClassName="max-h-[70vh] overflow-y-auto">
        <TableHeader>
          <TableRow>
            <TableHead>Company</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead>Plan</TableHead>
            <TableHead className="text-right">Seats</TableHead>
            <TableHead className="text-right">Tickets</TableHead>
            <TableHead>Customer since</TableHead>
            <TableHead>Health</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {customers.map((customer) => (
            <TableRow key={customer.id}>
              <TableCell className="font-medium">{customer.name}</TableCell>
              <TableCell className="text-muted-foreground">
                {customer.contactName}
              </TableCell>
              <TableCell className="text-muted-foreground">
                {customer.plan}
              </TableCell>
              <TableCell className="text-right tabular-nums">
                {customer.seats}
              </TableCell>
              <TableCell className="text-right tabular-nums">
                {ticketCountByCustomer[customer.id] ?? 0}
              </TableCell>
              <TableCell className="whitespace-nowrap text-muted-foreground">
                {formatDate(customer.createdAt)}
              </TableCell>
              <TableCell>
                <Badge variant={healthVariant(customer.healthScore)}>
                  {healthLabel(customer.healthScore)}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
