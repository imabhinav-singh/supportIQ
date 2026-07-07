"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import {
  AGENT_OPTIONS,
  PRIORITY_OPTIONS,
  STATUS_OPTIONS,
} from "@/features/tickets/data/mock-tickets";
import { useTicketDetail } from "@/features/tickets/detail/context";
import {
  ticketPropertiesSchema,
  type TicketPropertiesFormValues,
} from "@/features/tickets/detail/schemas";

const SELECT_CLASSNAME =
  "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-soft focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring";

export function TicketPropertiesCard() {
  const { ticket, updateProperties } = useTicketDetail();

  const form = useForm<TicketPropertiesFormValues>({
    resolver: zodResolver(ticketPropertiesSchema),
    defaultValues: {
      status: ticket.status,
      priority: ticket.priority,
      agent: ticket.agent,
    },
  });

  function onSubmit(values: TicketPropertiesFormValues) {
    updateProperties(values);
  }

  function submitOnChange() {
    // Auto-save: each field commits immediately once it passes validation,
    // matching how properties panels behave in most support tools.
    void form.handleSubmit(onSubmit)();
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Properties</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form className="space-y-3">
            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Status</FormLabel>
                  <FormControl>
                    <select
                      {...field}
                      className={SELECT_CLASSNAME}
                      onChange={(event) => {
                        field.onChange(event);
                        submitOnChange();
                      }}
                    >
                      {STATUS_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="priority"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Priority</FormLabel>
                  <FormControl>
                    <select
                      {...field}
                      className={SELECT_CLASSNAME}
                      onChange={(event) => {
                        field.onChange(event);
                        submitOnChange();
                      }}
                    >
                      {PRIORITY_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="agent"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Assigned agent</FormLabel>
                  <FormControl>
                    <select
                      {...field}
                      className={SELECT_CLASSNAME}
                      onChange={(event) => {
                        field.onChange(event);
                        submitOnChange();
                      }}
                    >
                      {AGENT_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </FormControl>
                </FormItem>
              )}
            />
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
