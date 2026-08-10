import { redirect } from "next/navigation";

import { AppSidebar } from "@/components/shared/app-sidebar";
import { MobileSidebar } from "@/components/shared/mobile-sidebar";
import { SkipToContent } from "@/components/shared/skip-to-content";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AssistantTrigger } from "@/features/ai-assistant";
import { APP_NAME } from "@/lib/constants";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Defense in depth: `middleware.ts` already redirects unauthenticated
  // requests away from this route group. This second check guards against
  // the layout somehow rendering without the middleware having run (e.g.
  // certain caching/edge configurations) — see Supabase's SSR auth docs.
  const supabase = await createClient();
  const user = supabase ? (await supabase.auth.getUser()).data.user : null;

  if (supabase && !user) {
    redirect("/login");
  }

  return (
    <SidebarProvider>
      <SkipToContent />
      <div className="flex min-h-screen">
        <AppSidebar user={user} />

        <div className="flex min-w-0 flex-1 flex-col">
          {/* Mobile-only top bar: hidden at the `lg` breakpoint, where the
              full sidebar (in AppSidebar) takes over. */}
          <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/60 lg:hidden">
            <MobileSidebar />
            <span className="text-sm font-medium">{APP_NAME}</span>
          </header>

          <main id="main-content" className="flex-1 overflow-x-hidden p-6">
            {children}
          </main>
        </div>
      </div>

      <AssistantTrigger />
    </SidebarProvider>
  );
}
