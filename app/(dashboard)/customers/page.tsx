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

const CUSTOMERS = [
  { name: "Acme Robotics", plan: "Enterprise", seats: 42, health: "Healthy" },
  { name: "Nova Analytics", plan: "Pro", seats: 12, health: "Healthy" },
  { name: "Bright Path Studio", plan: "Starter", seats: 3, health: "New" },
  { name: "Kestrel Logistics", plan: "Pro", seats: 18, health: "At risk" },
];

const HEALTH_VARIANT = {
  Healthy: "success",
  New: "secondary",
  "At risk": "warning",
} as const;

export default function CustomersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Customers"
        description="Every account on a paid or trial plan."
      />
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Company</TableHead>
            <TableHead>Plan</TableHead>
            <TableHead>Seats</TableHead>
            <TableHead>Health</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {CUSTOMERS.map((customer) => (
            <TableRow key={customer.name}>
              <TableCell className="font-medium">{customer.name}</TableCell>
              <TableCell className="text-muted-foreground">
                {customer.plan}
              </TableCell>
              <TableCell className="tabular-nums">{customer.seats}</TableCell>
              <TableCell>
                <Badge
                  variant={
                    HEALTH_VARIANT[
                      customer.health as keyof typeof HEALTH_VARIANT
                    ]
                  }
                >
                  {customer.health}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
