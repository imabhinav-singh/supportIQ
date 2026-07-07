"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Pencil, X } from "lucide-react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useTicketDetail } from "@/features/tickets/detail/context";
import {
  customerInfoSchema,
  type CustomerInfoFormValues,
} from "@/features/tickets/detail/schemas";

export function CustomerInfoCard() {
  const { ticket, updateCustomerInfo } = useTicketDetail();
  const [isEditing, setIsEditing] = React.useState(false);

  const form = useForm<CustomerInfoFormValues>({
    resolver: zodResolver(customerInfoSchema),
    defaultValues: ticket.customerInfo,
  });

  function startEditing() {
    form.reset(ticket.customerInfo);
    setIsEditing(true);
  }

  function onSubmit(values: CustomerInfoFormValues) {
    updateCustomerInfo({ ...values, phone: values.phone ?? "" });
    setIsEditing(false);
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle>Customer information</CardTitle>
        {!isEditing && (
          <Button
            variant="ghost"
            size="icon"
            className="size-7"
            onClick={startEditing}
            aria-label="Edit customer information"
          >
            <Pencil className="size-3.5" />
          </Button>
        )}
      </CardHeader>
      <CardContent>
        {isEditing ? (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Contact name</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="company"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex justify-end gap-2 pt-1">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setIsEditing(false)}
                >
                  <X className="size-3.5" />
                  Cancel
                </Button>
                <Button type="submit" size="sm">
                  <Check className="size-3.5" />
                  Save
                </Button>
              </div>
            </form>
          </Form>
        ) : (
          <dl className="space-y-3 text-sm">
            <div className="flex items-center justify-between gap-2">
              <dt className="text-muted-foreground">Contact</dt>
              <dd className="font-medium">{ticket.customerInfo.name}</dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-muted-foreground">Email</dt>
              <dd className="truncate font-medium">
                {ticket.customerInfo.email}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-muted-foreground">Phone</dt>
              <dd className="font-medium">
                {ticket.customerInfo.phone || "—"}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-muted-foreground">Company</dt>
              <dd className="font-medium">{ticket.customerInfo.company}</dd>
            </div>
          </dl>
        )}
      </CardContent>
    </Card>
  );
}
