import { notFound } from "next/navigation";
import { getDomainBySlug, getAllDomainSlugs } from "@/lib/queries/domain";
import { getArticlesByDomain } from "@/lib/queries/articles";
import { ArticleCard } from "@/components/cards/article-card";
import { EditorialGrid } from "@/components/shared/editorial-grid";
import { KnowledgeLine } from "@/components/shared/knowledge-line";
import Link from "next/link";

export async function generateStaticParams() {
  const slugs = await getAllDomainSlugs();
  return slugs.map((d) => ({ slug: d.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export default async function DomainPage({ params }: Props) {
  const { slug } = await params;
  const [domain, articles] = await Promise.all([
    getDomainBySlug(slug),
    getArticlesByDomain(slug),
  ]);

  if (!domain) return notFound();

  return (
    <div className="relative min-h-screen">
      <EditorialGrid />

      {/* Hero */}
      <section className="relative border-b border-border px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/explorar"
            className="font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground transition-opacity hover:opacity-70"
          >
            ← Explorar
          </Link>

          <div className="mt-6 flex flex-col gap-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-primary">
              Domínio
            </p>
            <h1 className="font-display text-6xl font-black leading-[0.85] tracking-tight sm:text-7xl md:text-[7rem]">
              {domain.name.toUpperCase()}
            </h1>
          </div>

          {domain.description && (
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              {domain.description}
            </p>
          )}

          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            {articles.length} {articles.length === 1 ? "artigo" : "artigos"}
          </p>
        </div>
      </section>

      <KnowledgeLine className="relative" />

      {/* Grid */}
      <section className="relative mx-auto max-w-6xl px-6 py-16 lg:px-8">
        {articles.length === 0 ? (
          <div className="flex flex-col items-center py-24 text-center">
            <span className="-rotate-6 font-display text-[6rem] font-black text-foreground/5">
              ?
            </span>
            <p className="mt-4 text-sm text-muted-foreground">
              Nenhum artigo publicado neste domínio ainda.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => {
              const words = article.content?.trim().split(/\s+/).length ?? 0;
              const minutes = Math.max(1, Math.round(words / 200));
              return (
                <ArticleCard
                  key={article.id}
                  title={article.title}
                  description={article.excerpt ?? ""}
                  readingTime={`${minutes} min de leitura`}
                  domain={article.domain.name}
                  href={`/artigos/${article.slug}`}
                />
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
