import { getArticleById } from "@/lib/queries/articles";
import { getDomains } from "@/lib/queries/domain";
import { getTags } from "@/lib/queries/tags";
import { ArticleEditor } from "@/components/mdx/article-editor";
import { deleteArticle } from "@/lib/actions/articles";
import { notFound } from "next/navigation";

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [article, domains, tags] = await Promise.all([
    getArticleById(id),
    getDomains(),
    getTags(),
  ]);

  if (!article) return notFound();

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
          Artigos
        </p>
        <h1 className="mt-1 font-display text-3xl font-black tracking-tight truncate">
          {article.title}
        </h1>
        <p className="mt-1 font-mono text-[11px] text-muted-foreground">
          /{article.slug}
        </p>
      </div>

      <ArticleEditor article={article} domains={domains} tags={tags} />

      {/* Zona de perigo */}
      <div className="rounded-md border border-red-500/20 bg-red-500/5 p-5">
        <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.25em] text-red-500">
          Zona de perigo
        </p>
        <p className="mb-4 text-sm text-muted-foreground">
          Deletar este artigo é permanente e não pode ser desfeito.
        </p>
        <form
          action={async () => {
            "use server";
            await deleteArticle(id);
          }}
        >
          <button
            type="submit"
            className="rounded-md border border-red-500/40 px-4 py-2 text-sm font-medium text-red-500 transition-colors hover:bg-red-500/10"
          >
            Deletar artigo
          </button>
        </form>
      </div>
    </div>
  );
}
