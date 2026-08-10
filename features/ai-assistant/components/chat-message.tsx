"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

import { MarkdownContent } from "@/components/shared/markdown-content";
import { cn } from "@/lib/utils";
import type { ChatMessage } from "@/features/ai-assistant/types/assistant.types";

function TypingDots() {
  return (
    <div
      className="flex items-center gap-1 py-1"
      role="status"
      aria-label="Assistant is typing"
    >
      {[0, 1, 2].map((dot) => (
        <motion.span
          key={dot}
          className="size-1.5 rounded-full bg-muted-foreground"
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
          transition={{
            duration: 0.9,
            repeat: Infinity,
            delay: dot * 0.15,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

function ChatMessageBubbleImpl({ message }: { message: ChatMessage }) {
  const isAssistant = message.role === "assistant";
  const isEmpty =
    isAssistant && message.streaming && message.content.length === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "flex gap-2.5",
        isAssistant ? "justify-start" : "justify-end",
      )}
    >
      {isAssistant && (
        <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
          <Sparkles className="size-3.5" aria-hidden="true" />
        </span>
      )}
      <div
        className={cn(
          "max-w-[85%] rounded-lg border px-3 py-2",
          isAssistant
            ? "border-border bg-secondary/30"
            : "border-primary/20 bg-primary/10",
        )}
      >
        {isEmpty ? (
          <TypingDots />
        ) : isAssistant ? (
          <MarkdownContent content={message.content} />
        ) : (
          <p className="whitespace-pre-wrap text-sm text-foreground">
            {message.content}
          </p>
        )}
      </div>
    </motion.div>
  );
}

// Memoized: streaming appends replace only the in-progress message's
// object reference (see `assistant-panel.tsx`), so every earlier bubble
// keeps the same props on each tick and can skip re-rendering entirely.
export const ChatMessageBubble = React.memo(ChatMessageBubbleImpl);
