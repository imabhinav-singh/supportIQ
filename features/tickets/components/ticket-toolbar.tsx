"use client";

import type { Table } from "@tanstack/react-table";
import { CheckCircle2, ChevronDown, Trash2, UserPlus, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  AGENT_OPTIONS,
  PRIORITY_OPTIONS,
  STATUS_OPTIONS,
} from "@/features/tickets/data/mock-tickets";
import type { Ticket } from "@/features/tickets/types/ticket.types";

interface TicketToolbarProps {
  table: Table<Ticket>;
  globalFilter: string;
  onGlobalFilterChange: (value: string) => void;
}

function FilterDropdown({
  label,
  options,
  selected,
  onChange,
}: {
  label: string;
  options: readonly string[];
  selected: string[];
  onChange: (next: string[]) => void;
}) {
  function toggle(option: string) {
    onChange(
      selected.includes(option)
        ? selected.filter((value) => value !== option)
        : [...selected, option],
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="gap-1.5">
          {label}
          {selected.length > 0 && (
            <span className="flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
              {selected.length}
            </span>
          )}
          <ChevronDown className="size-3.5 opacity-60" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-48">
        <DropdownMenuLabel>Filter by {label.toLowerCase()}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {options.map((option) => (
          <DropdownMenuCheckboxItem
            key={option}
            checked={selected.includes(option)}
            onSelect={(event) => event.preventDefault()}
            onCheckedChange={() => toggle(option)}
          >
            {option}
          </DropdownMenuCheckboxItem>
        ))}
        {selected.length > 0 && (
          <>
            <DropdownMenuSeparator />
            <button
              type="button"
              onClick={() => onChange([])}
              className="w-full rounded-md px-2 py-1.5 text-left text-sm text-muted-foreground outline-none transition-colors hover:bg-secondary focus:bg-secondary"
            >
              Clear
            </button>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function TicketToolbar({
  table,
  globalFilter,
  onGlobalFilterChange,
}: TicketToolbarProps) {
  const selectedCount = table.getFilteredSelectedRowModel().rows.length;

  const statusFilter =
    (table.getColumn("status")?.getFilterValue() as string[]) ?? [];
  const priorityFilter =
    (table.getColumn("priority")?.getFilterValue() as string[]) ?? [];
  const agentFilter =
    (table.getColumn("agent")?.getFilterValue() as string[]) ?? [];

  const activeFilterCount =
    statusFilter.length +
    priorityFilter.length +
    agentFilter.length +
    (globalFilter ? 1 : 0);

  if (selectedCount > 0) {
    return (
      <div className="flex flex-wrap items-center gap-3 p-3">
        <Button
          variant="ghost"
          size="sm"
          className="gap-1.5"
          onClick={() => table.resetRowSelection()}
        >
          <X className="size-3.5" />
          {selectedCount} selected
        </Button>
        <div className="ml-auto flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-1.5">
            <UserPlus className="size-3.5" />
            Assign
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5">
            <CheckCircle2 className="size-3.5" />
            Mark resolved
          </Button>
          <Button variant="destructive" size="sm" className="gap-1.5">
            <Trash2 className="size-3.5" />
            Delete
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2 p-3">
      <Input
        value={globalFilter}
        onChange={(event) => onGlobalFilterChange(event.target.value)}
        placeholder="Search tickets, customers, IDs…"
        aria-label="Search tickets"
        className="h-8 w-full sm:w-64"
      />
      <div className="flex flex-wrap items-center gap-2">
        <FilterDropdown
          label="Status"
          options={STATUS_OPTIONS}
          selected={statusFilter}
          onChange={(next) =>
            table
              .getColumn("status")
              ?.setFilterValue(next.length ? next : undefined)
          }
        />
        <FilterDropdown
          label="Priority"
          options={PRIORITY_OPTIONS}
          selected={priorityFilter}
          onChange={(next) =>
            table
              .getColumn("priority")
              ?.setFilterValue(next.length ? next : undefined)
          }
        />
        <FilterDropdown
          label="Agent"
          options={AGENT_OPTIONS}
          selected={agentFilter}
          onChange={(next) =>
            table
              .getColumn("agent")
              ?.setFilterValue(next.length ? next : undefined)
          }
        />
        {activeFilterCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            className="gap-1 text-muted-foreground"
            onClick={() => {
              table.resetColumnFilters();
              onGlobalFilterChange("");
            }}
          >
            <X className="size-3.5" />
            Clear filters
          </Button>
        )}
      </div>
    </div>
  );
}
