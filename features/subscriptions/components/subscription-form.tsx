"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useCreateSubscription } from "@/features/subscriptions/hooks/use-subscriptions";
import {
  createSubscriptionSchema,
  type CreateSubscriptionFormValues,
} from "@/features/subscriptions/schemas/subscription.schema";

const PLAN_OPTIONS: {
  value: CreateSubscriptionFormValues["plan"];
  label: string;
}[] = [
  { value: "starter", label: "Starter — Free" },
  { value: "pro", label: "Pro — $299/mo" },
  { value: "enterprise", label: "Enterprise — $1,499/mo" },
];

interface SubscriptionFormProps {
  onSuccess?: () => void;
}

export function SubscriptionForm({ onSuccess }: SubscriptionFormProps) {
  const form = useForm<CreateSubscriptionFormValues>({
    resolver: zodResolver(createSubscriptionSchema),
    defaultValues: {
      customerName: "",
      customerEmail: "",
      plan: "starter",
    },
  });

  const createSubscription = useCreateSubscription();

  function onSubmit(values: CreateSubscriptionFormValues) {
    createSubscription.mutate(values, {
      onSuccess: () => {
        form.reset();
        onSuccess?.();
      },
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="customerName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Customer name</FormLabel>
              <FormControl>
                <Input placeholder="Acme Robotics" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="customerEmail"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Billing email</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="billing@acmerobotics.com"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="plan"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Plan</FormLabel>
              <FormControl>
                <select
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  {...field}
                >
                  {PLAN_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {createSubscription.isError ? (
          <p className="text-sm font-medium text-destructive">
            Something went wrong. Please try again.
          </p>
        ) : null}

        <Button
          type="submit"
          className="w-full"
          disabled={createSubscription.isPending}
        >
          {createSubscription.isPending ? "Creating…" : "Create subscription"}
        </Button>
      </form>
    </Form>
  );
}
