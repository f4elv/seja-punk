import { requireAdmin } from "@/lib/auth-guard";
import { MobileHeader, SidebarContent } from "@/components/layout/sidebar";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdmin();

  return (
    <div className="min-h-screen bg-muted/30">
      {/* mobile: topbar + drawer */}
      <div className="md:hidden">
        <MobileHeader />
      </div>

      {/* desktop: sidebar + conteúdo lado a lado */}
      <div className="md:flex md:min-h-screen">
        <aside className="hidden md:flex w-56 shrink-0 flex-col border-r border-border bg-card px-3 py-6 gap-4">
          <SidebarContent />
        </aside>

        <main className="flex-1 p-4 md:p-8 min-w-0">{children}</main>
      </div>
    </div>
  );
}
