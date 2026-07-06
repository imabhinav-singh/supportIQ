"use client";

import * as React from "react";
import {
  AlertTriangle,
  Bell,
  CheckCircle2,
  ChevronDown,
  CreditCard,
  Info,
  LayoutDashboard,
  LogOut,
  Settings,
  Users,
} from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Modal } from "@/components/ui/modal";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarNavItem,
  SidebarProvider,
  SidebarToggle,
} from "@/components/ui/sidebar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const SAMPLE_ROWS = [
  {
    name: "Acme Robotics",
    plan: "Enterprise",
    status: "Active",
    mrr: "$1,499",
  },
  { name: "Nova Analytics", plan: "Pro", status: "Active", mrr: "$299" },
  {
    name: "Bright Path Studio",
    plan: "Starter",
    status: "Trialing",
    mrr: "$0",
  },
  { name: "Kestrel Logistics", plan: "Pro", status: "Past due", mrr: "$299" },
];

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <h2 className="text-lg font-medium tracking-tight">{title}</h2>
        {description ? (
          <p className="text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {children}
    </section>
  );
}

export default function DesignSystemPage() {
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [isDeleting, setIsDeleting] = React.useState(false);

  function handleConfirmDelete() {
    setIsDeleting(true);
    setTimeout(() => {
      setIsDeleting(false);
      setModalOpen(false);
    }, 900);
  }

  return (
    <div className="space-y-16 pb-24">
      <div className="space-y-2">
        <p className="text-sm font-medium text-primary">Design system</p>
        <h1 className="text-3xl font-semibold tracking-tight">
          Enterprise SaaS components
        </h1>
        <p className="max-w-xl text-sm text-muted-foreground">
          Dark by default, built on shadcn/ui primitives, tuned for a Linear /
          Vercel / Stripe-style product surface: blue primary, purple accent,
          generous rounding, and soft layered shadows instead of gradients.
        </p>
      </div>

      <Section
        title="Buttons"
        description="Every variant and size, built on class-variance-authority."
      >
        <div className="flex flex-wrap items-center gap-3">
          <Button>Default</Button>
          <Button variant="accent">Accent</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
          <Button variant="destructive">Destructive</Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="default">Default</Button>
          <Button size="lg">Large</Button>
          <Button size="icon" aria-label="Settings">
            <Settings />
          </Button>
          <Button disabled>Disabled</Button>
        </div>
      </Section>

      <Section title="Badges" description="Soft, tinted status pills.">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>Default</Badge>
          <Badge variant="accent">Accent</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="success">Active</Badge>
          <Badge variant="warning">Past due</Badge>
          <Badge variant="destructive">Canceled</Badge>
          <Badge variant="outline">Outline</Badge>
        </div>
      </Section>

      <Section title="Alerts" description="Inline status messaging.">
        <div className="grid gap-4 sm:grid-cols-2">
          <Alert variant="info">
            <Info />
            <AlertTitle>Heads up</AlertTitle>
            <AlertDescription>
              Your trial ends in 3 days. Add a payment method to keep access.
            </AlertDescription>
          </Alert>
          <Alert variant="success">
            <CheckCircle2 />
            <AlertTitle>Payment received</AlertTitle>
            <AlertDescription>
              Your invoice for June has been paid in full.
            </AlertDescription>
          </Alert>
          <Alert variant="warning">
            <AlertTriangle />
            <AlertTitle>Usage approaching limit</AlertTitle>
            <AlertDescription>
              You&apos;ve used 92% of your monthly API quota.
            </AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <AlertTriangle />
            <AlertTitle>Payment failed</AlertTitle>
            <AlertDescription>
              We couldn&apos;t charge your card ending in 4242.
            </AlertDescription>
          </Alert>
        </div>
      </Section>

      <Section
        title="Cards"
        description="Surfaces with soft shadows instead of harsh borders."
      >
        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Monthly revenue</CardTitle>
              <CardDescription>Across all active subscriptions</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold tracking-tight">$7,098</p>
              <p className="text-xs text-success">+13.6% vs last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Active customers</CardTitle>
              <CardDescription>Currently on a paid plan</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold tracking-tight">248</p>
              <p className="text-xs text-muted-foreground">+9 this week</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Upgrade to Enterprise</CardTitle>
              <CardDescription>
                Unlock SSO, audit logs, and SLAs
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <Button variant="accent" className="w-full">
                Talk to sales
              </Button>
            </CardFooter>
          </Card>
        </div>
      </Section>

      <Section title="Inputs" description="Form fields paired with labels.">
        <div className="grid max-w-md gap-4">
          <div className="space-y-2">
            <Label htmlFor="demo-email">Email</Label>
            <Input id="demo-email" type="email" placeholder="you@company.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="demo-name">Company name</Label>
            <Input id="demo-name" placeholder="Acme Robotics" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="demo-disabled">Disabled</Label>
            <Input id="demo-disabled" disabled placeholder="Not editable" />
          </div>
        </div>
      </Section>

      <Section
        title="Dropdown menu"
        description="Built on Radix, styled to match the popover tokens."
      >
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              Account
              <ChevronDown className="size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuLabel>My account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <Users />
              Team members
            </DropdownMenuItem>
            <DropdownMenuItem>
              <CreditCard />
              Billing
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <LogOut />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </Section>

      <Section title="Table" description="Dense data display for dashboards.">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Plan</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">MRR</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {SAMPLE_ROWS.map((row) => (
              <TableRow key={row.name}>
                <TableCell className="font-medium">{row.name}</TableCell>
                <TableCell className="text-muted-foreground">
                  {row.plan}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={
                      row.status === "Active"
                        ? "success"
                        : row.status === "Past due"
                          ? "warning"
                          : "secondary"
                    }
                  >
                    {row.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {row.mrr}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Section>

      <Section
        title="Dialog"
        description="Headless primitive for custom overlay layouts."
      >
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="outline">Open dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Invite a teammate</DialogTitle>
              <DialogDescription>
                They&apos;ll receive an email invite to join your workspace.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-2">
              <Label htmlFor="invite-email">Email address</Label>
              <Input
                id="invite-email"
                type="email"
                placeholder="teammate@company.com"
              />
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setDialogOpen(false)}>Send invite</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Section>

      <Section
        title="Modal"
        description="Opinionated confirm/action modal built on top of Dialog."
      >
        <Button variant="destructive" onClick={() => setModalOpen(true)}>
          Delete workspace
        </Button>
        <Modal
          open={modalOpen}
          onOpenChange={setModalOpen}
          title="Delete workspace"
          description="This permanently deletes all projects, data, and billing history. This cannot be undone."
          confirmLabel="Delete workspace"
          confirmVariant="destructive"
          onConfirm={handleConfirmDelete}
          isConfirming={isDeleting}
        />
      </Section>

      <Section title="Sidebar" description="Collapsible app navigation shell.">
        <div className="h-[420px] overflow-hidden rounded-xl border">
          <SidebarProvider>
            <div className="flex h-full">
              <Sidebar>
                <SidebarHeader>
                  <div className="flex size-7 items-center justify-center rounded-md bg-primary text-xs font-semibold text-primary-foreground">
                    S
                  </div>
                  <span className="text-sm font-medium">SaaS App</span>
                  <SidebarToggle className="ml-auto" />
                </SidebarHeader>
                <SidebarContent>
                  <SidebarGroup label="Workspace">
                    <SidebarNavItem
                      href="/dashboard"
                      label="Dashboard"
                      icon={LayoutDashboard}
                    />
                    <SidebarNavItem
                      href="/design-system"
                      label="Team"
                      icon={Users}
                    />
                    <SidebarNavItem
                      href="/design-system"
                      label="Billing"
                      icon={CreditCard}
                    />
                  </SidebarGroup>
                  <SidebarGroup label="Account">
                    <SidebarNavItem
                      href="/design-system"
                      label="Notifications"
                      icon={Bell}
                    />
                    <SidebarNavItem
                      href="/design-system"
                      label="Settings"
                      icon={Settings}
                    />
                  </SidebarGroup>
                </SidebarContent>
                <SidebarFooter>
                  <SidebarNavItem
                    href="/design-system"
                    label="Log out"
                    icon={LogOut}
                  />
                </SidebarFooter>
              </Sidebar>
              <div className="flex flex-1 items-center justify-center bg-background text-sm text-muted-foreground">
                Page content
              </div>
            </div>
          </SidebarProvider>
        </div>
      </Section>
    </div>
  );
}
