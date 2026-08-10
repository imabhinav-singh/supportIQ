"use client";

import * as React from "react";
import { Sparkles } from "lucide-react";
import dynamic from "next/dynamic";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

// Pulls in react-markdown + remark-gfm, which every other dashboard page
// pays for unless this is code-split. Since the panel only renders once
// the sheet is opened, the import is only fetched on first open.
const AssistantPanel = dynamic(
  () =>
    import("@/features/ai-assistant/components/assistant-panel").then(
      (mod) => mod.AssistantPanel,
    ),
  {
    loading: () => (
      <div className="space-y-3 p-1">
        <Skeleton className="h-16 w-4/5" />
        <Skeleton className="ml-auto h-10 w-3/5" />
        <Skeleton className="h-20 w-4/5" />
      </div>
    ),
    ssr: false,
  },
);

export function AssistantTrigger() {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <Button
        onClick={() => setOpen(true)}
        className="shadow-soft-lg fixed bottom-5 right-5 z-40 gap-2 rounded-full"
        size="lg"
      >
        <Sparkles className="size-4" />
        Ask AI
      </Button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="right"
          className="flex w-full flex-col gap-0 bg-card text-card-foreground sm:max-w-md"
        >
          <SheetHeader className="border-b pb-4">
            <SheetTitle className="flex items-center gap-2 text-card-foreground">
              <Sparkles className="size-4 text-accent" />
              AI Assistant
            </SheetTitle>
            <SheetDescription>
              Ask about tickets, customers, or support trends. Responses are
              generated from your workspace data.
            </SheetDescription>
          </SheetHeader>
          <div className="min-h-0 flex-1 py-2">
            {open && <AssistantPanel />}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
