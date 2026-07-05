import { z } from "zod";

export const subscriptionPlanSchema = z.enum(["starter", "pro", "enterprise"]);

export const createSubscriptionSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(80, "Name must be under 80 characters."),
  customerEmail: z
    .string()
    .trim()
    .min(1, "Email is required.")
    .email("Enter a valid email address."),
  plan: subscriptionPlanSchema,
});

export type CreateSubscriptionFormValues = z.infer<
  typeof createSubscriptionSchema
>;
