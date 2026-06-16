import Link from "next/link";
import { requireAdmin } from "@/lib/auth-guard";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdmin();

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 border-r p-4 space-y-4">
        <h1 className="text-lg font-bold">SEJA PUNK</h1>

        <nav className="space-y-2 text-sm">
          <Link href="/dashboard">Visão geral</Link>

          <Link href="/dashboard/articles">Artigos</Link>

          <Link href="/dashboard/domains">Domínios</Link>

          <Link href="/dashboard/tags">Tags</Link>

          <Link href="/dashboard/users">Usuários</Link>
        </nav>
      </aside>

      {/* Conteúdo */}
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
