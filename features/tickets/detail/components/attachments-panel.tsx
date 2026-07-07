"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Paperclip, Upload } from "lucide-react";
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
import { Input } from "@/components/ui/input";
import { useTicketDetail } from "@/features/tickets/detail/context";
import {
  attachmentFormSchema,
  type AttachmentFormValues,
} from "@/features/tickets/detail/schemas";

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function AttachmentsPanel() {
  const { ticket, addAttachment } = useTicketDetail();
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const form = useForm<AttachmentFormValues>({
    resolver: zodResolver(attachmentFormSchema),
    defaultValues: { fileName: "", fileSize: 0, note: "" },
  });

  const selectedFileName = form.watch("fileName");

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    form.setValue("fileName", file.name, { shouldValidate: true });
    form.setValue("fileSize", file.size);
  }

  function onSubmit(values: AttachmentFormValues) {
    addAttachment(values.fileName, values.fileSize, values.note || undefined);
    form.reset({ fileName: "", fileSize: 0, note: "" });
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Attachments</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          {ticket.attachments.length === 0 ? (
            <p className="text-sm text-muted-foreground">No attachments yet.</p>
          ) : (
            ticket.attachments.map((attachment) => (
              <div
                key={attachment.id}
                className="flex items-center gap-3 rounded-lg border p-3 text-sm"
              >
                <Paperclip className="size-4 shrink-0 text-muted-foreground" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{attachment.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatBytes(attachment.size)} · uploaded by{" "}
                    {attachment.uploadedBy}
                    {attachment.note ? ` — ${attachment.note}` : ""}
                  </p>
                </div>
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
              name="fileName"
              render={() => (
                <FormItem>
                  <FormControl>
                    <div className="flex items-center gap-2">
                      <Input
                        ref={fileInputRef}
                        type="file"
                        onChange={handleFileChange}
                        className="h-9 cursor-pointer file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-secondary file:px-3 file:py-1 file:text-xs file:font-medium"
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="note"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      placeholder="Optional note about this file…"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex justify-end">
              <Button
                type="submit"
                size="sm"
                variant="outline"
                disabled={!selectedFileName}
                className="gap-1.5"
              >
                <Upload className="size-3.5" />
                Attach file
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
