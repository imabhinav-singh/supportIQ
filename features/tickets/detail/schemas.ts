import { z } from "zod";

export const customerInfoSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(80),
  email: z
    .string()
    .trim()
    .min(1, "Email is required.")
    .email("Enter a valid email address."),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number looks too long.")
    .optional()
    .or(z.literal("")),
  company: z
    .string()
    .trim()
    .min(2, "Company must be at least 2 characters.")
    .max(80),
});

export type CustomerInfoFormValues = z.infer<typeof customerInfoSchema>;

export const ticketPropertiesSchema = z.object({
  status: z.enum(["Open", "In progress", "Waiting", "Resolved", "Closed"]),
  priority: z.enum(["Urgent", "High", "Medium", "Low"]),
  agent: z.string().min(1, "Select an agent."),
});

export type TicketPropertiesFormValues = z.infer<typeof ticketPropertiesSchema>;

export const tagFormSchema = z.object({
  tag: z
    .string()
    .trim()
    .min(1, "Enter a tag.")
    .max(24, "Keep tags under 24 characters.")
    .regex(
      /^[a-zA-Z0-9\s-]+$/,
      "Tags can only contain letters, numbers, and dashes.",
    ),
});

export type TagFormValues = z.infer<typeof tagFormSchema>;

export const replyFormSchema = z.object({
  body: z.string().trim().min(3, "Write a short reply before sending."),
});

export type ReplyFormValues = z.infer<typeof replyFormSchema>;

export const internalNoteFormSchema = z.object({
  body: z.string().trim().min(3, "Write a short note."),
});

export type InternalNoteFormValues = z.infer<typeof internalNoteFormSchema>;

export const attachmentFormSchema = z.object({
  fileName: z.string().min(1, "Choose a file to attach."),
  fileSize: z.number().min(0).default(0),
  note: z
    .string()
    .trim()
    .max(140, "Keep the note under 140 characters.")
    .optional(),
});

export type AttachmentFormValues = z.infer<typeof attachmentFormSchema>;
