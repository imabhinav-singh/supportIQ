"use client";

import * as React from "react";
import { SendHorizonal, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ChatMessageBubble } from "@/features/ai-assistant/components/chat-message";
import {
  SUGGESTED_PROMPTS,
  getMockAssistantResponse,
} from "@/features/ai-assistant/data/mock-responses";
import { streamMockText } from "@/features/ai-assistant/lib/mock-stream";
import type { ChatMessage } from "@/features/ai-assistant/types/assistant.types";

let idCounter = 0;
function nextId(prefix: string) {
  idCounter += 1;
  return `${prefix}-${Date.now()}-${idCounter}`;
}

export function AssistantPanel() {
  const [messages, setMessages] = React.useState<ChatMessage[]>([]);
  const [input, setInput] = React.useState("");
  const [isStreaming, setIsStreaming] = React.useState(false);
  const cancelStreamRef = React.useRef<(() => void) | null>(null);
  const scrollAnchorRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    scrollAnchorRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages]);

  React.useEffect(() => {
    return () => cancelStreamRef.current?.();
  }, []);

  function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isStreaming) return;

    const userMessage: ChatMessage = {
      id: nextId("user"),
      role: "user",
      content: trimmed,
      createdAt: new Date().toISOString(),
    };
    const assistantMessageId = nextId("assistant");
    const assistantMessage: ChatMessage = {
      id: assistantMessageId,
      role: "assistant",
      content: "",
      createdAt: new Date().toISOString(),
      streaming: true,
    };

    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    setInput("");
    setIsStreaming(true);

    const fullResponse = getMockAssistantResponse(trimmed);

    // Brief "thinking" pause before the first token, like a real model call.
    const thinkingDelay = setTimeout(() => {
      cancelStreamRef.current = streamMockText(
        fullResponse,
        (partial) => {
          setMessages((prev) =>
            prev.map((message) =>
              message.id === assistantMessageId
                ? { ...message, content: partial }
                : message,
            ),
          );
        },
        () => {
          setMessages((prev) =>
            prev.map((message) =>
              message.id === assistantMessageId
                ? { ...message, streaming: false }
                : message,
            ),
          );
          setIsStreaming(false);
        },
      );
    }, 500);

    cancelStreamRef.current = () => clearTimeout(thinkingDelay);
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    sendMessage(input);
  }

  return (
    <div className="flex h-full flex-col">
      <div
        role="log"
        aria-live="polite"
        aria-atomic="false"
        className="flex-1 space-y-4 overflow-y-auto px-1 py-2"
      >
        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-4 px-4 text-center">
            <span className="flex size-10 items-center justify-center rounded-full bg-accent/15 text-accent">
              <Sparkles className="size-5" />
            </span>
            <div className="space-y-1">
              <p className="text-sm font-medium">
                Ask about tickets, customers, or trends
              </p>
              <p className="text-xs text-muted-foreground">
                Try one of these, or type your own question below.
              </p>
            </div>
            <div className="flex w-full flex-col gap-2">
              {SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="rounded-lg border bg-secondary/30 px-3 py-2 text-left text-sm text-foreground outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <ChatMessageBubble key={message.id} message={message} />
            ))}
            <div ref={scrollAnchorRef} />
          </>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-end gap-2 border-t pt-3"
      >
        <textarea
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              sendMessage(input);
            }
          }}
          rows={1}
          placeholder="Ask the AI assistant…"
          disabled={isStreaming}
          className="shadow-soft flex-1 resize-none rounded-md border border-input bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:opacity-60"
        />
        <Button
          type="submit"
          size="icon"
          disabled={isStreaming || !input.trim()}
          aria-label="Send message"
        >
          <SendHorizonal className="size-4" />
        </Button>
      </form>
    </div>
  );
}
