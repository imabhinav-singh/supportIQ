import { AppSidebar } from "@/components/shared/app-sidebar";
import { MobileSidebar } from "@/components/shared/mobile-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AssistantTrigger } from "@/features/ai-assistant";
import { APP_NAME } from "@/lib/constants";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen">
        <AppSidebar />

        <div className="flex min-w-0 flex-1 flex-col">
          {/* Mobile-only top bar: hidden at the `lg` breakpoint, where the
              full sidebar (in AppSidebar) takes over. */}
          <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/60 lg:hidden">
            <MobileSidebar />
            <span className="text-sm font-medium">{APP_NAME}</span>
          </header>

          <main className="flex-1 overflow-x-hidden p-6">{children}</main>
        </div>
      </div>

      <AssistantTrigger />
    </SidebarProvider>
  );
}
