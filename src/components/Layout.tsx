import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Footer } from "@/components/Footer";
import { ToolSearch } from "@/components/ToolSearch";
import { CookieConsent } from "@/components/CookieConsent";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-14 flex items-center gap-3 border-b bg-card px-4 shrink-0">
            <SidebarTrigger className="shrink-0" />
            <ToolSearch />
          </header>
          <main className="flex-1 overflow-auto">{children}</main>
          <Footer />
        </div>
      </div>
      <CookieConsent />
    </SidebarProvider>
  );
}
