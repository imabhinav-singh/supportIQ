"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { SendHorizonal } from "lucide-react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { cn } from "@/lib/utils";
import { useTicketDetail } from "@/features/tickets/detail/context";
import {
  replyFormSchema,
  type ReplyFormValues,
} from "@/features/tickets/detail/schemas";

function formatTime(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

export function ConversationPanel() {
  const { ticket, addMessage, draftReply, setDraftReply } = useTicketDetail();

  const form = useForm<ReplyFormValues>({
    resolver: zodResolver(replyFormSchema),
    defaultValues: { body: "" },
  });

  // One-shot sync: when the AI panel's "Use this reply" button sets a
  // draft, push it into the form once, then clear it so further local
  // typing doesn't get overwritten.
  React.useEffect(() => {
    if (draftReply) {
      form.setValue("body", draftReply, { shouldValidate: true });
      setDraftReply("");
    }
  }, [draftReply, form, setDraftReply]);

  function onSubmit(values: ReplyFormValues) {
    addMessage(values.body);
    form.reset({ body: "" });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Conversation</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          {ticket.messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "max-w-[85%] rounded-lg border p-3 text-sm",
                message.authorType === "agent"
                  ? "ml-auto border-primary/20 bg-primary/10"
                  : "border-border bg-secondary/30",
              )}
            >
              <p className="mb-1 text-xs font-medium text-muted-foreground">
                {message.author} · {formatTime(message.createdAt)}
              </p>
              <p>{message.body}</p>
            </div>
          ))}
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
                      rows={3}
                      placeholder="Write a reply to the customer…"
                      className="shadow-soft flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex justify-end">
              <Button type="submit" size="sm" className="gap-1.5">
                <SendHorizonal className="size-3.5" />
                Send reply
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
