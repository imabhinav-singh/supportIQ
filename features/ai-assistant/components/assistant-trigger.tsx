"use client";

import * as React from "react";
import { Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { AssistantPanel } from "@/features/ai-assistant/components/assistant-panel";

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
            <AssistantPanel />
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
