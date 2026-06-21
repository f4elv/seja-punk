import { prisma } from "@/lib/prisma";

async function getDashboardStats() {
  const [articles, domains, tags, users] = await Promise.all([
    prisma.article.count(),
    prisma.domain.count(),
    prisma.tag.count(),
    prisma.user.count(),
  ]);

  return { articles, domains, tags, users };
}

export default async function DashboardPage() {
  const stats = await getDashboardStats();

  const items = [
    { label: "Artigos", value: stats.articles },
    { label: "Domínios", value: stats.domains },
    { label: "Tags", value: stats.tags },
    { label: "Usuários", value: stats.users },
  ];

  return (
    <div className="space-y-8">
      <div className="border-b border-border pb-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
          Dashboard
        </p>
        <h1 className="mt-1 font-display text-3xl md:text-4xl font-black leading-tight tracking-tight">
          Visão geral
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Bem-vindo ao painel administrativo do SEJA PUNK.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {items.map((stat) => (
          <div
            key={stat.label}
            className="rounded-md border border-border bg-card p-4"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
              {stat.label}
            </p>
            <p className="mt-1.5 font-display text-3xl font-black tracking-tight text-foreground">
              {stat.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
