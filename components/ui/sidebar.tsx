"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const COLLAPSED_WIDTH = 64;
const EXPANDED_WIDTH = 256;

interface SidebarContextValue {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  toggle: () => void;
}

const SidebarContext = React.createContext<SidebarContextValue | null>(null);

export function useSidebar() {
  const context = React.useContext(SidebarContext);
  if (!context) {
    throw new Error("Sidebar components must be used within <SidebarProvider>");
  }
  return context;
}

export function SidebarProvider({
  children,
  defaultCollapsed = false,
}: {
  children: React.ReactNode;
  defaultCollapsed?: boolean;
}) {
  const [collapsed, setCollapsed] = React.useState(defaultCollapsed);
  const toggle = React.useCallback(() => setCollapsed((prev) => !prev), []);

  // Linear-style keyboard shortcut: Cmd/Ctrl + B toggles the sidebar from
  // anywhere in the app.
  React.useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const isModifierPressed = event.metaKey || event.ctrlKey;
      if (isModifierPressed && event.key.toLowerCase() === "b") {
        event.preventDefault();
        toggle();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggle]);

  const value = React.useMemo(
    () => ({ collapsed, setCollapsed, toggle }),
    [collapsed, toggle],
  );

  return (
    <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
  );
}

export function Sidebar({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const { collapsed } = useSidebar();

  return (
    <motion.aside
      data-collapsed={collapsed}
      animate={{ width: collapsed ? COLLAPSED_WIDTH : EXPANDED_WIDTH }}
      transition={{ type: "tween", duration: 0.2, ease: "easeInOut" }}
      className={cn(
        "sticky top-0 hidden h-screen flex-col overflow-hidden border-r border-sidebar-border bg-sidebar text-sidebar-foreground lg:flex",
        className,
      )}
    >
      {children}
    </motion.aside>
  );
}

export function SidebarHeader({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex h-14 shrink-0 items-center gap-2 border-b border-sidebar-border px-4",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function SidebarContent({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <nav
      aria-label="Primary"
      className={cn(
        "flex-1 space-y-5 overflow-y-auto overflow-x-hidden px-2 py-4",
        className,
      )}
    >
      {children}
    </nav>
  );
}

export function SidebarFooter({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "shrink-0 space-y-0.5 border-t border-sidebar-border p-2",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function SidebarGroup({
  label,
  children,
}: {
  label?: string;
  children: React.ReactNode;
}) {
  const { collapsed } = useSidebar();

  return (
    <div className="space-y-1">
      <AnimatePresence initial={false}>
        {label && !collapsed ? (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.15 }}
            className="overflow-hidden px-2.5 text-xs font-medium uppercase tracking-wide text-sidebar-foreground/40"
          >
            {label}
          </motion.p>
        ) : null}
      </AnimatePresence>
      <div className="space-y-0.5">{children}</div>
    </div>
  );
}

export interface SidebarNavItemProps {
  href: string;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  badge?: React.ReactNode;
  /** Match sub-routes too (e.g. /dashboard/*). Defaults to exact match. */
  matchPrefix?: boolean;
  /** Force expanded label rendering regardless of sidebar collapse state
   * (used by the mobile drawer, which is never "collapsed"). */
  forceExpanded?: boolean;
}

export function SidebarNavItem({
  href,
  label,
  icon: Icon,
  badge,
  matchPrefix = false,
  forceExpanded = false,
}: SidebarNavItemProps) {
  const pathname = usePathname();
  const { collapsed } = useSidebar();
  const showLabel = forceExpanded || !collapsed;

  const isActive = matchPrefix
    ? pathname === href || pathname?.startsWith(`${href}/`)
    : pathname === href;

  return (
    <Link
      href={href}
      title={!showLabel ? label : undefined}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "group relative flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm font-medium outline-none transition-colors",
        "focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar",
        isActive
          ? "bg-sidebar-accent text-sidebar-accent-foreground"
          : "text-sidebar-foreground/65 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
      )}
    >
      {isActive ? (
        <motion.span
          layoutId="sidebar-active-indicator"
          className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-primary"
          transition={{ type: "spring", stiffness: 500, damping: 40 }}
        />
      ) : null}
      {Icon ? <Icon className="size-4 shrink-0" /> : null}
      <AnimatePresence initial={false}>
        {showLabel ? (
          <motion.span
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "auto" }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ duration: 0.15 }}
            className="flex flex-1 items-center justify-between overflow-hidden whitespace-nowrap"
          >
            <span className="truncate">{label}</span>
            {badge}
          </motion.span>
        ) : null}
      </AnimatePresence>
    </Link>
  );
}

export function SidebarToggle({ className }: { className?: string }) {
  const { collapsed, toggle } = useSidebar();

  return (
    <Button
      variant="ghost"
      size="icon"
      className={cn("size-8 shrink-0", className)}
      onClick={toggle}
      aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      aria-keyshortcuts="Meta+B"
      title={`${collapsed ? "Expand" : "Collapse"} sidebar (⌘B)`}
    >
      {collapsed ? (
        <PanelLeftOpen className="size-4" />
      ) : (
        <PanelLeftClose className="size-4" />
      )}
    </Button>
  );
}
