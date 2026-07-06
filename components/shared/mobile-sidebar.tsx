"use client";

import * as React from "react";
import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarNavItem,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { APP_NAME } from "@/lib/constants";
import { NAV_SECTIONS, SETTINGS_NAV_ITEM } from "@/lib/nav-config";

/**
 * Mobile navigation drawer. Wraps the same nav config and primitives as
 * `AppSidebar`, but always renders expanded (labels visible) and closes
 * itself on navigation. Only rendered below the `lg` breakpoint — see
 * `MobileTopBar`.
 */
export function MobileSidebar() {
  const [open, setOpen] = React.useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="p-0">
        <SheetHeader className="h-14 justify-center border-b border-sidebar-border px-4">
          <SheetTitle className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-md bg-primary text-xs font-semibold text-primary-foreground">
              {APP_NAME.charAt(0)}
            </span>
            {APP_NAME}
          </SheetTitle>
        </SheetHeader>

        {/* Own SidebarProvider so nav items render fully expanded,
            independent of the desktop sidebar's collapse state. */}
        <SidebarProvider defaultCollapsed={false}>
          <div
            className="flex flex-1 flex-col overflow-hidden"
            onClick={() => setOpen(false)}
          >
            <SidebarContent>
              {NAV_SECTIONS.map((section) => (
                <SidebarGroup key={section.label} label={section.label}>
                  {section.items.map((item) => (
                    <SidebarNavItem key={item.href} {...item} forceExpanded />
                  ))}
                </SidebarGroup>
              ))}
            </SidebarContent>
            <SidebarFooter>
              <SidebarNavItem {...SETTINGS_NAV_ITEM} forceExpanded />
            </SidebarFooter>
          </div>
        </SidebarProvider>
      </SheetContent>
    </Sheet>
  );
}
