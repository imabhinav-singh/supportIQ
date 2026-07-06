"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ArrowUpDown, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { SentimentBadge } from "@/features/tickets/components/sentiment-badge";
import type {
  Ticket,
  TicketPriority,
  TicketStatus,
} from "@/features/tickets/types/ticket.types";

const PRIORITY_RANK: Record<TicketPriority, number> = {
  Urgent: 3,
  High: 2,
  Medium: 1,
  Low: 0,
};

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
  "default" | "accent" | "secondary" | "success" | "outline"
> = {
  Open: "default",
  "In progress": "accent",
  Waiting: "secondary",
  Resolved: "success",
  Closed: "outline",
};

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(iso));
}

function SortableHeader({
  label,
  sorted,
  onSort,
}: {
  label: string;
  sorted: false | "asc" | "desc";
  onSort: () => void;
}) {
  const Icon =
    sorted === "asc" ? ArrowUp : sorted === "desc" ? ArrowDown : ArrowUpDown;

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={onSort}
      className="-ml-3 h-8 gap-1.5 px-3 text-xs font-medium uppercase tracking-wide text-muted-foreground hover:text-foreground"
    >
      {label}
      <Icon className="size-3.5" />
    </Button>
  );
}

interface ColumnActions {
  onViewDetails: (ticket: Ticket) => void;
  onAiSummary: (ticket: Ticket) => void;
}

export function getTicketColumns({
  onViewDetails,
  onAiSummary,
}: ColumnActions): ColumnDef<Ticket>[] {
  return [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && "indeterminate")
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all tickets on this page"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label={`Select ticket ${row.original.id}`}
        />
      ),
      enableSorting: false,
      enableHiding: false,
      size: 36,
    },
    {
      accessorKey: "id",
      header: ({ column }) => (
        <SortableHeader
          label="Ticket"
          sorted={column.getIsSorted()}
          onSort={() => column.toggleSorting(column.getIsSorted() === "asc")}
        />
      ),
      cell: ({ row }) => (
        <div className="max-w-72">
          <p className="truncate font-medium">{row.original.subject}</p>
          <p className="text-xs text-muted-foreground">{row.original.id}</p>
        </div>
      ),
    },
    {
      accessorKey: "customer",
      header: ({ column }) => (
        <SortableHeader
          label="Customer"
          sorted={column.getIsSorted()}
          onSort={() => column.toggleSorting(column.getIsSorted() === "asc")}
        />
      ),
      cell: ({ getValue }) => (
        <span className="text-muted-foreground">{getValue<string>()}</span>
      ),
    },
    {
      accessorKey: "priority",
      header: ({ column }) => (
        <SortableHeader
          label="Priority"
          sorted={column.getIsSorted()}
          onSort={() => column.toggleSorting(column.getIsSorted() === "asc")}
        />
      ),
      cell: ({ getValue }) => {
        const priority = getValue<TicketPriority>();
        return <Badge variant={PRIORITY_VARIANT[priority]}>{priority}</Badge>;
      },
      sortingFn: (rowA, rowB) =>
        PRIORITY_RANK[rowA.original.priority] -
        PRIORITY_RANK[rowB.original.priority],
      filterFn: (row, columnId, filterValue: string[]) =>
        !filterValue?.length || filterValue.includes(row.getValue(columnId)),
    },
    {
      accessorKey: "status",
      header: ({ column }) => (
        <SortableHeader
          label="Status"
          sorted={column.getIsSorted()}
          onSort={() => column.toggleSorting(column.getIsSorted() === "asc")}
        />
      ),
      cell: ({ getValue }) => {
        const status = getValue<TicketStatus>();
        return <Badge variant={STATUS_VARIANT[status]}>{status}</Badge>;
      },
      filterFn: (row, columnId, filterValue: string[]) =>
        !filterValue?.length || filterValue.includes(row.getValue(columnId)),
    },
    {
      accessorKey: "agent",
      header: ({ column }) => (
        <SortableHeader
          label="Agent"
          sorted={column.getIsSorted()}
          onSort={() => column.toggleSorting(column.getIsSorted() === "asc")}
        />
      ),
      cell: ({ getValue }) => (
        <span className="hidden text-muted-foreground sm:inline">
          {getValue<string>()}
        </span>
      ),
      filterFn: (row, columnId, filterValue: string[]) =>
        !filterValue?.length || filterValue.includes(row.getValue(columnId)),
    },
    {
      accessorKey: "createdAt",
      header: ({ column }) => (
        <SortableHeader
          label="Created"
          sorted={column.getIsSorted()}
          onSort={() => column.toggleSorting(column.getIsSorted() === "asc")}
        />
      ),
      cell: ({ getValue }) => (
        <span className="hidden whitespace-nowrap text-muted-foreground md:inline">
          {formatDate(getValue<string>())}
        </span>
      ),
    },
    {
      accessorKey: "sentimentScore",
      header: ({ column }) => (
        <SortableHeader
          label="Sentiment"
          sorted={column.getIsSorted()}
          onSort={() => column.toggleSorting(column.getIsSorted() === "asc")}
        />
      ),
      cell: ({ getValue }) => (
        <span className="hidden lg:inline">
          <SentimentBadge score={getValue<number>()} />
        </span>
      ),
    },
    {
      id: "actions",
      header: () => <span className="sr-only">Actions</span>,
      enableSorting: false,
      enableHiding: false,
      cell: ({ row }) => (
        <div className="flex items-center justify-end gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="gap-1.5"
            onClick={() => onAiSummary(row.original)}
          >
            <Sparkles className="size-3.5 text-accent" />
            <span className="hidden xl:inline">AI Summary</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewDetails(row.original)}
          >
            View details
          </Button>
        </div>
      ),
    },
  ];
}
