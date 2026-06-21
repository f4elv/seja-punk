"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useCallback } from "react";
import { ArrowUpRight } from "lucide-react";
import { ArticleCard } from "@/components/cards/article-card";
import { EditorialGrid } from "@/components/shared/editorial-grid";
import { BackButton } from "@/components/shared/back-button";
import { KnowledgeLine } from "@/components/shared/knowledge-line";

type Domain = {
  id: string;
  name: string;
  slug: string;
  _count: { articles: number };
};
type Tag = {
  id: string;
  name: string;
  slug: string;
  _count: { articles: number };
};
type Article = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  domain: { name: string; slug: string };
  tags: { tag: { name: string; slug: string } }[];
};

type Props = {
  articles: Article[];
  domains: Domain[];
  tags: Tag[];
  activedominio?: string;
  activeTag?: string;
};

export function ExplorarClient({
  articles,
  domains,
  tags,
  activedominio,
  activeTag,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const setFilter = useCallback(
    (key: "dominio" | "tag", value: string | null) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) params.set(key, value);
      else params.delete(key);
      router.push(`${pathname}?${params.toString()}`);
    },
    [router, pathname, searchParams],
  );

  const clearAll = () => router.push(pathname);

  const hasFilter = !!activedominio || !!activeTag;

  return (
    <div className="relative min-h-screen">
      <EditorialGrid />

      {/* Hero da página */}
      <section className="relative px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <BackButton />
          <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-primary">
            Explorar
          </p>
          <h1 className="mt-4 font-display text-6xl font-black leading-[0.85] tracking-tight sm:text-7xl md:text-[8rem]">
            TUDO
            <span className="-rotate-3 ml-4 inline-block text-primary">
              AQUI
            </span>
          </h1>
          <p className="mt-6 max-w-md text-muted-foreground">
            {articles.length} {articles.length === 1 ? "artigo" : "artigos"}
            {hasFilter ? " encontrados" : " publicados"}
          </p>
        </div>
      </section>

      <KnowledgeLine className="relative" />

      <section className="relative mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-16">
          {/* Sidebar de filtros */}
          <aside className="w-full shrink-0 space-y-8 lg:w-52">
            {hasFilter && (
              <button
                onClick={clearAll}
                className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary hover:opacity-70 transition-opacity"
              >
                ← Limpar filtros
              </button>
            )}
            {/* Domínios */}
            <div>
              <div className="mb-3 flex px-2 items-center justify-between">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  Domínios
                </p>
                <span className="font-mono text-[9px] text-muted-foreground/50">
                  ↗ ver página
                </span>
              </div>
              <div className="flex flex-col gap-1">
                {domains.map((domain) => {
                  const active = activedominio === domain.slug;
                  return (
                    <div
                      key={domain.id}
                      className="group flex items-center justify-center gap-1"
                    >
                      <button
                        onClick={() =>
                          setFilter("dominio", active ? null : domain.slug)
                        }
                        className={`flex flex-1 items-center justify-between rounded-md px-2 py-1.5 text-left text-sm transition-colors ${
                          active
                            ? "bg-primary/10 text-primary"
                            : "text-muted-foreground hover:bg-accent hover:text-foreground"
                        }`}
                      >
                        <span>{domain.name}</span>
                        <span className="font-mono text-[10px]">
                          {domain._count.articles}
                        </span>
                      </button>

                      <Link
                        href={`/dominios/${domain.slug}`}
                        className="rounded-md p-1.5 text-muted-foreground/40 transition-all group-hover:opacity-100 hover:bg-accent hover:text-foreground"
                        title={`Ver página de ${domain.name}`}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Tags */}
            <div>
              <p className="mb-3 px-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                Tags
              </p>
              <div className="flex flex-wrap gap-1.5">
                {tags.map((tag) => {
                  const active = activeTag === tag.slug;
                  return (
                    <button
                      key={tag.id}
                      onClick={() => setFilter("tag", active ? null : tag.slug)}
                      className={`rounded-full border px-2 py-1 font-mono text-[10px] transition-colors ${
                        active
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
                      }`}
                    >
                      {tag.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Grid de artigos */}
          <div className="flex-1 min-w-0">
            {articles.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <span className="-rotate-6 font-display text-[6rem] font-black text-foreground/5">
                  ?
                </span>
                <p className="mt-4 text-sm text-muted-foreground">
                  Nenhum artigo encontrado com esses filtros.
                </p>
                <button
                  onClick={clearAll}
                  className="mt-4 font-mono text-[10px] uppercase tracking-[0.3em] text-primary hover:opacity-70 transition-opacity"
                >
                  Limpar filtros
                </button>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {articles.map((article) => (
                  <ArticleCard
                    key={article.id}
                    title={article.title}
                    description={article.excerpt ?? ""}
                    readingTime={calcReadingTime(article)}
                    domain={article.domain.name}
                    href={`/artigos/${article.slug}`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function calcReadingTime(article: Article): string {
  const words = (article.excerpt ?? "").trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min de leitura`;
}
