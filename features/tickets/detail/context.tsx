"use client";

import * as React from "react";

import type {
  Attachment,
  CustomerInfo,
  InternalNote,
  Message,
  TicketDetail,
  TimelineEvent,
} from "@/features/tickets/detail/types";
import type {
  TicketPriority,
  TicketStatus,
} from "@/features/tickets/types/ticket.types";

let idCounter = 0;
function nextId(prefix: string) {
  idCounter += 1;
  return `${prefix}-${Date.now()}-${idCounter}`;
}

interface TicketDetailContextValue {
  ticket: TicketDetail;
  draftReply: string;
  setDraftReply: (value: string) => void;
  updateProperties: (data: {
    status: TicketStatus;
    priority: TicketPriority;
    agent: string;
  }) => void;
  updateCustomerInfo: (data: CustomerInfo) => void;
  addTag: (tag: string) => boolean;
  removeTag: (tag: string) => void;
  addMessage: (body: string) => void;
  addInternalNote: (body: string) => void;
  addAttachment: (name: string, size: number, note?: string) => void;
}

const TicketDetailContext =
  React.createContext<TicketDetailContextValue | null>(null);

export function useTicketDetail() {
  const context = React.useContext(TicketDetailContext);
  if (!context) {
    throw new Error(
      "useTicketDetail must be used within <TicketDetailProvider>",
    );
  }
  return context;
}

export function TicketDetailProvider({
  initialTicket,
  children,
}: {
  initialTicket: TicketDetail;
  children: React.ReactNode;
}) {
  const [ticket, setTicket] = React.useState(initialTicket);
  const [draftReply, setDraftReply] = React.useState("");

  const pushTimelineEvent = React.useCallback(
    (event: Omit<TimelineEvent, "id" | "timestamp">) => {
      setTicket((prev) => ({
        ...prev,
        timeline: [
          ...prev.timeline,
          { ...event, id: nextId("evt"), timestamp: new Date().toISOString() },
        ],
      }));
    },
    [],
  );

  const updateProperties = React.useCallback<
    TicketDetailContextValue["updateProperties"]
  >((data) => {
    setTicket((prev) => {
      const changes: string[] = [];
      if (prev.status !== data.status)
        changes.push(`status set to ${data.status}`);
      if (prev.priority !== data.priority)
        changes.push(`priority set to ${data.priority}`);
      if (prev.agent !== data.agent) changes.push(`assigned to ${data.agent}`);

      const timeline =
        changes.length > 0
          ? [
              ...prev.timeline,
              {
                id: nextId("evt"),
                type: "status" as const,
                label: `Updated: ${changes.join(", ")}`,
                actor: "You",
                timestamp: new Date().toISOString(),
              },
            ]
          : prev.timeline;

      return { ...prev, ...data, timeline };
    });
  }, []);

  const updateCustomerInfo = React.useCallback((data: CustomerInfo) => {
    setTicket((prev) => ({
      ...prev,
      customerInfo: data,
      customer: data.company,
    }));
  }, []);

  const addTag = React.useCallback(
    (tag: string) => {
      const normalized = tag.trim().toLowerCase();
      let added = false;
      setTicket((prev) => {
        if (
          prev.tags.some((existing) => existing.toLowerCase() === normalized)
        ) {
          return prev;
        }
        added = true;
        return { ...prev, tags: [...prev.tags, normalized] };
      });
      if (added) {
        pushTimelineEvent({
          type: "tag",
          label: `Tag added: ${normalized}`,
          actor: "You",
        });
      }
      return added;
    },
    [pushTimelineEvent],
  );

  const removeTag = React.useCallback((tag: string) => {
    setTicket((prev) => ({
      ...prev,
      tags: prev.tags.filter((existing) => existing !== tag),
    }));
  }, []);

  const addMessage = React.useCallback(
    (body: string) => {
      const message: Message = {
        id: nextId("msg"),
        author: "You",
        authorType: "agent",
        body,
        createdAt: new Date().toISOString(),
      };
      setTicket((prev) => ({ ...prev, messages: [...prev.messages, message] }));
      pushTimelineEvent({
        type: "message",
        label: "You replied",
        actor: "You",
      });
      setDraftReply("");
    },
    [pushTimelineEvent],
  );

  const addInternalNote = React.useCallback(
    (body: string) => {
      const note: InternalNote = {
        id: nextId("note"),
        author: "You",
        body,
        createdAt: new Date().toISOString(),
      };
      setTicket((prev) => ({
        ...prev,
        internalNotes: [...prev.internalNotes, note],
      }));
      pushTimelineEvent({
        type: "note",
        label: "Internal note added",
        actor: "You",
      });
    },
    [pushTimelineEvent],
  );

  const addAttachment = React.useCallback(
    (name: string, size: number, note?: string) => {
      const attachment: Attachment = {
        id: nextId("att"),
        name,
        size,
        note,
        uploadedBy: "You",
        uploadedAt: new Date().toISOString(),
      };
      setTicket((prev) => ({
        ...prev,
        attachments: [...prev.attachments, attachment],
      }));
      pushTimelineEvent({
        type: "attachment",
        label: `Attachment added: ${name}`,
        actor: "You",
      });
    },
    [pushTimelineEvent],
  );

  const value = React.useMemo<TicketDetailContextValue>(
    () => ({
      ticket,
      draftReply,
      setDraftReply,
      updateProperties,
      updateCustomerInfo,
      addTag,
      removeTag,
      addMessage,
      addInternalNote,
      addAttachment,
    }),
    [
      ticket,
      draftReply,
      updateProperties,
      updateCustomerInfo,
      addTag,
      removeTag,
      addMessage,
      addInternalNote,
      addAttachment,
    ],
  );

  return (
    <TicketDetailContext.Provider value={value}>
      {children}
    </TicketDetailContext.Provider>
  );
}
