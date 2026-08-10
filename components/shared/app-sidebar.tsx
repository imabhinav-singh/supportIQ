"use client";

import type { User } from "@supabase/supabase-js";
import { ChevronsUpDown, LogOut, User as UserIcon } from "lucide-react";
import { useRouter } from "next/navigation";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarNavItem,
  SidebarToggle,
  useSidebar,
} from "@/components/ui/sidebar";
import { useAuth } from "@/features/auth";
import { APP_NAME } from "@/lib/constants";
import { NAV_SECTIONS, SETTINGS_NAV_ITEM } from "@/lib/nav-config";

function getDisplayName(user: User | null): string {
  if (!user) return "Guest";
  return (
    (user.user_metadata?.full_name as string | undefined) ||
    user.email ||
    "Account"
  );
}

export function AppSidebar({ user: initialUser }: { user: User | null }) {
  const { collapsed } = useSidebar();
  const { user: liveUser, signOut } = useAuth();
  const router = useRouter();

  // `initialUser` comes from the server (accurate on first paint); once
  // the client-side auth listener resolves, prefer its live value so sign
  // out is reflected immediately without a full reload.
  const user = liveUser ?? initialUser;
  const displayName = getDisplayName(user);

  async function handleSignOut() {
    await signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary text-xs font-semibold text-primary-foreground">
          {APP_NAME.charAt(0)}
        </div>
        {!collapsed && (
          <span className="truncate text-sm font-medium">{APP_NAME}</span>
        )}
        <SidebarToggle className="ml-auto" />
      </SidebarHeader>

      <SidebarContent>
        {NAV_SECTIONS.map((section) => (
          <SidebarGroup key={section.label} label={section.label}>
            {section.items.map((item) => (
              <SidebarNavItem key={item.href} {...item} />
            ))}
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter>
        <SidebarNavItem {...SETTINGS_NAV_ITEM} />

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm font-medium text-sidebar-foreground/80 outline-none transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring"
            >
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                <UserIcon className="size-3.5" />
              </span>
              {!collapsed && (
                <>
                  <span className="flex-1 truncate">{displayName}</span>
                  <ChevronsUpDown className="size-3.5 shrink-0 opacity-60" />
                </>
              )}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" side="top" className="w-56">
            <DropdownMenuLabel className="truncate">
              {displayName}
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <UserIcon />
              Profile
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive" onSelect={handleSignOut}>
              <LogOut />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
