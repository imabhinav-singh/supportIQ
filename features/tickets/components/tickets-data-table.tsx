"use client";

import * as React from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnFiltersState,
  type RowSelectionState,
  type SortingState,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useDebounce } from "@/hooks/use-debounce";
import { AiSummaryModal } from "@/features/tickets/components/ai-summary-modal";
import { getTicketColumns } from "@/features/tickets/components/columns";
import { TicketPagination } from "@/features/tickets/components/ticket-pagination";
import { TicketToolbar } from "@/features/tickets/components/ticket-toolbar";
import { MOCK_TICKETS } from "@/features/tickets/data/mock-tickets";
import type { Ticket } from "@/features/tickets/types/ticket.types";

function globalFilterFn(
  row: { original: Ticket },
  _columnId: string,
  filterValue: string,
) {
  const query = filterValue.trim().toLowerCase();
  if (!query) return true;
  const ticket = row.original;
  return (
    ticket.id.toLowerCase().includes(query) ||
    ticket.subject.toLowerCase().includes(query) ||
    ticket.customer.toLowerCase().includes(query)
  );
}

export function TicketsDataTable() {
  const [sorting, setSorting] = React.useState<SortingState>([
    { id: "createdAt", desc: true },
  ]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    [],
  );
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});
  const [searchInput, setSearchInput] = React.useState("");
  const debouncedSearch = useDebounce(searchInput, 200);

  const [summaryTicket, setSummaryTicket] = React.useState<Ticket | null>(null);

  const columns = React.useMemo(
    () => getTicketColumns({ onAiSummary: setSummaryTicket }),
    [],
  );

  const table = useReactTable({
    data: MOCK_TICKETS,
    columns,
    state: {
      sorting,
      columnFilters,
      rowSelection,
      globalFilter: debouncedSearch,
    },
    getRowId: (row) => row.id,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onRowSelectionChange: setRowSelection,
    globalFilterFn,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      pagination: { pageSize: 10 },
    },
  });

  const rows = table.getRowModel().rows;

  return (
    <div className="shadow-soft overflow-hidden rounded-xl bg-card">
      <TicketToolbar
        table={table}
        globalFilter={searchInput}
        onGlobalFilterChange={setSearchInput}
      />

      <Table containerClassName="max-h-[600px] overflow-y-auto rounded-none border-y">
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id} className="hover:bg-transparent">
              {headerGroup.headers.map((header) => {
                const sortState = header.column.getIsSorted();
                const ariaSort = header.column.getCanSort()
                  ? sortState === "asc"
                    ? "ascending"
                    : sortState === "desc"
                      ? "descending"
                      : "none"
                  : undefined;

                return (
                  <TableHead key={header.id} aria-sort={ariaSort}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {rows.length ? (
            rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() ? "selected" : undefined}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={columns.length}
                className="h-24 text-center text-muted-foreground"
              >
                No tickets match your filters.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <TicketPagination table={table} />

      <AiSummaryModal
        ticket={summaryTicket}
        onOpenChange={(open) => !open && setSummaryTicket(null)}
      />
    </div>
  );
}
