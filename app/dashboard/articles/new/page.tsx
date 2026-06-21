import { getDomains } from "@/lib/queries/domain";
import { getTags } from "@/lib/queries/tags";
import { ArticleEditor } from "@/components/mdx/article-editor";

export default async function NewArticlePage() {
  const [domains, tags] = await Promise.all([getDomains(), getTags()]);

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
          Artigos
        </p>
        <h1 className="mt-1 font-display text-3xl font-black tracking-tight">
          Novo artigo
        </h1>
      </div>
      <ArticleEditor domains={domains} tags={tags} />
    </div>
  );
}
