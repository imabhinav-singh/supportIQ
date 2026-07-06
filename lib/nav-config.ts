import {
  BarChart3,
  BookOpen,
  Headphones,
  LayoutDashboard,
  Settings,
  Sparkles,
  Ticket,
  Users,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  matchPrefix?: boolean;
}

export interface NavSection {
  label?: string;
  items: NavItem[];
}

/** Primary navigation shown in the enterprise sidebar and mobile drawer. */
export const NAV_SECTIONS: NavSection[] = [
  {
    label: "Workspace",
    items: [
      { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { href: "/tickets", label: "Tickets", icon: Ticket, matchPrefix: true },
      {
        href: "/customers",
        label: "Customers",
        icon: Users,
        matchPrefix: true,
      },
      { href: "/agents", label: "Agents", icon: Headphones, matchPrefix: true },
    ],
  },
  {
    label: "Insights",
    items: [
      {
        href: "/analytics",
        label: "Analytics",
        icon: BarChart3,
        matchPrefix: true,
      },
      {
        href: "/ai-insights",
        label: "AI Insights",
        icon: Sparkles,
        matchPrefix: true,
      },
      {
        href: "/knowledge-base",
        label: "Knowledge Base",
        icon: BookOpen,
        matchPrefix: true,
      },
    ],
  },
];

/** Rendered separately, pinned to the bottom of the sidebar. */
export const SETTINGS_NAV_ITEM: NavItem = {
  href: "/settings",
  label: "Settings",
  icon: Settings,
  matchPrefix: true,
};
