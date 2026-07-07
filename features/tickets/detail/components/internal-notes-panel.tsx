"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Lock } from "lucide-react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { useTicketDetail } from "@/features/tickets/detail/context";
import {
  internalNoteFormSchema,
  type InternalNoteFormValues,
} from "@/features/tickets/detail/schemas";

function formatTime(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function InternalNotesPanel() {
  const { ticket, addInternalNote } = useTicketDetail();

  const form = useForm<InternalNoteFormValues>({
    resolver: zodResolver(internalNoteFormSchema),
    defaultValues: { body: "" },
  });

  function onSubmit(values: InternalNoteFormValues) {
    addInternalNote(values.body);
    form.reset({ body: "" });
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Lock className="size-4 text-muted-foreground" />
          <CardTitle>Internal notes</CardTitle>
        </div>
        <CardDescription>
          Only visible to your team, never to the customer.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          {ticket.internalNotes.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No internal notes yet.
            </p>
          ) : (
            ticket.internalNotes.map((note) => (
              <div
                key={note.id}
                className="rounded-lg border border-warning/30 bg-warning/10 p-3 text-sm"
              >
                <p className="mb-1 text-xs font-medium text-muted-foreground">
                  {note.author} · {formatTime(note.createdAt)}
                </p>
                <p>{note.body}</p>
              </div>
            ))
          )}
        </div>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-2 border-t pt-4"
          >
            <FormField
              control={form.control}
              name="body"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <textarea
                      {...field}
                      rows={2}
                      placeholder="Leave a note for your team…"
                      className="shadow-soft flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex justify-end">
              <Button type="submit" size="sm" variant="secondary">
                Add note
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
