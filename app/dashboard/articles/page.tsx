import { getArticles } from "@/lib/queries/articles";
import Link from "next/link";

export default async function ArticlesPage() {
  const articles = await getArticles();

  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between border-b border-border pb-6">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
            Conteúdo
          </p>
          <h1 className="mt-1 font-display text-3xl font-black tracking-tight md:text-4xl">
            Artigos
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {articles.length} {articles.length === 1 ? "artigo" : "artigos"}
          </p>
        </div>
        <Link
          href="/dashboard/articles/new"
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-85"
        >
          Novo artigo
        </Link>
      </div>

      {articles.length === 0 ? (
        <div className="rounded-md border border-dashed border-border py-16 text-center">
          <p className="text-sm text-muted-foreground">Nenhum artigo ainda.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-md border border-border">
          {articles.map((article, i) => (
            <Link
              key={article.id}
              href={`/dashboard/articles/${article.id}`}
              className={`flex items-center gap-3 px-4 py-3 bg-card hover:bg-accent/40 transition-colors ${
                i !== 0 ? "border-t border-border" : ""
              }`}
            >
              <div
                className={`h-1.5 w-1.5 rounded-full flex-shrink-0 ${
                  article.published ? "bg-green-500" : "bg-muted-foreground/40"
                }`}
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {article.title}
                </p>
                <p className="font-mono text-[11px] text-muted-foreground">
                  {article.domain.name} · /{article.slug}
                </p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                {article.tags.slice(0, 2).map(({ tag }) => (
                  <span
                    key={tag.id}
                    className="rounded-full border border-border px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                  >
                    {tag.name}
                  </span>
                ))}
                {article.tags.length > 2 && (
                  <span className="font-mono text-[10px] text-muted-foreground">
                    +{article.tags.length - 2}
                  </span>
                )}
              </div>
              <span
                className={`font-mono text-[10px] rounded-full border px-2 py-0.5 flex-shrink-0 ${
                  article.published
                    ? "border-green-500/30 text-green-500"
                    : "border-border text-muted-foreground"
                }`}
              >
                {article.published ? "publicado" : "rascunho"}
              </span>
              <i
                className="ti ti-chevron-right text-base text-muted-foreground"
                aria-hidden
              />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
