import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

async function getDomainsWithCount() {
  return prisma.domain.findMany({
    orderBy: { name: "asc" },
    include: {
      _count: { select: { articles: { where: { published: true } } } },
    },
  });
}

export async function DomainsSection() {
  const domains = await getDomainsWithCount();

  if (domains.length === 0) return null;

  return (
    <section className="border-t border-border py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.4em] text-primary">
          Universos
        </p>

        <div className="mt-6 flex items-end justify-between">
          <h2 className="font-display text-6xl font-black">
            Explore por domínio
          </h2>
          <Link
            href="/explorar"
            className="hidden font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground transition-opacity hover:opacity-70 sm:block"
          >
            Ver todos →
          </Link>
        </div>

        <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3 rounded-md overflow-hidden border border-border">
          {domains.map((domain) => (
            <Link
              key={domain.id}
              href={`/dominios/${domain.slug}`}
              className="group flex flex-col justify-between bg-card p-8 transition-colors hover:bg-accent/40 min-h-[180px]"
            >
              <div className="flex items-start justify-between">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
                  {domain._count.articles}{" "}
                  {domain._count.articles === 1 ? "artigo" : "artigos"}
                </p>
                <ArrowUpRight
                  size={16}
                  className="text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </div>

              <div>
                <h3 className="font-display text-3xl font-black leading-tight tracking-tight">
                  {domain.name}
                </h3>
                {domain.description && (
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                    {domain.description}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
