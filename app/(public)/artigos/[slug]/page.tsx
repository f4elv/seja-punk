import { notFound } from "next/navigation";
import { getArticleBySlug } from "@/lib/queries/articles";
import { getAllArticleSlugs } from "@/lib/queries/domain";
import { extractToc } from "@/lib/toc";
import { renderMdx } from "@/lib/mdx";
import { TableOfContents } from "@/components/layout/toc";
import { KnowledgeLine } from "@/components/shared/knowledge-line";
import Link from "next/link";
import { Comments } from "@/components/layout/comments";
import { BackButton } from "@/components/shared/back-button";

export async function generateStaticParams() {
  const slugs = await getAllArticleSlugs();
  return slugs.map((a) => ({ slug: a.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return notFound();

  const [{ content }, toc] = await Promise.all([
    renderMdx(article.content),
    Promise.resolve(extractToc(article.content)),
  ]);

  const words = article.content.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.round(words / 200));

  return (
    <div className="min-h-screen">
      {/* Header do artigo */}
      <header>
        <div className="mx-auto max-w-6xl px-6 pt-10 lg:px-8">
          <BackButton />
        </div>
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 flex items-center flex-col text-center">
          <div className="flex items-center gap-3">
            <Link
              href={`/dominios/${article.domain.slug}`}
              className="font-mono text-[10px] uppercase tracking-[0.4em] text-primary transition-opacity hover:opacity-70 text-center"
            >
              {article.domain.name}
            </Link>
            <span className="text-border">·</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              {minutes} min de leitura
            </span>
          </div>

          <h1 className="mt-6 font-display text-5xl font-black leading-[0.9] tracking-tight sm:text-6xl md:text-7xl">
            {article.title}
          </h1>

          {article.excerpt && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {article.excerpt}
            </p>
          )}

          {article.tags.length > 0 && (
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {article.tags.map(({ tag }) => (
                <Link
                  key={tag.id}
                  href={`/explorar?tag=${tag.slug}`}
                  className="rounded-full border border-border px-3 py-1 font-mono text-[10px] text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {tag.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </header>

      <KnowledgeLine className="relative" />

      {/* Conteúdo + TOC */}
      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <div className="flex gap-16">
          {/* Artigo */}
          <article className="min-w-0 flex-1">
            <div
              className="
    prose prose-lg max-w-none
    prose-headings:font-display prose-headings:font-black prose-headings:tracking-tight
    prose-headings:text-foreground
    prose-h1:text-5xl prose-h2:text-3xl prose-h3:text-2xl
    prose-p:text-foreground/80
    prose-strong:text-foreground
    prose-a:text-primary prose-a:no-underline hover:prose-a:opacity-70
    prose-blockquote:border-l-primary prose-blockquote:not-italic prose-blockquote:text-muted-foreground
    prose-code:rounded prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5
    prose-code:text-foreground prose-code:before:content-none prose-code:after:content-none
    prose-pre:bg-muted prose-pre:border prose-pre:border-border
    prose-pre:text-foreground
    prose-img:rounded-md
    prose-hr:border-border
    prose-li:text-foreground/80
    prose-thead:text-foreground
    prose-td:text-foreground/80
  "
            >
              {content}
            </div>
          </article>
          {/* TOC — sticky no desktop */}
          {toc.length > 0 && (
            <aside className="hidden w-52 shrink-0 xl:block">
              <div className="sticky top-24">
                <TableOfContents items={toc} />
              </div>
            </aside>
          )}
        </div>
        {/* Assinatura */}
        <div className="flex mt-2 items-end justify-between">
          <div>
            <p className="tracking-[0.1rem] font-mono">Acabe com o mundo</p>
            <p className="font-logo text-2xl text-primary -rotate-2 inline-block mt-1">
              Seja Punk
            </p>
          </div>
          <p className="font-mono text-2xl tracking-[0.3em] uppercase">R.R</p>
        </div>
      </div>
      <KnowledgeLine className="relative" />

      <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
        <Comments articleId={article.id} slug={article.slug} />
      </div>
    </div>
  );
}
