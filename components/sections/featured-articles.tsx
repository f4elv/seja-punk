import { ArticleCard } from "@/components/cards/article-card";
import { prisma } from "@/lib/prisma";

async function getLatestArticles() {
  return prisma.article.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
    take: 6,
    include: {
      domain: { select: { name: true } },
    },
  });
}

export async function FeaturedArticles() {
  const articles = await getLatestArticles();

  if (articles.length === 0) return null;

  const words = (content: string) => content.trim().split(/\s+/).length;

  return (
    <section className="border-t border-border py-32">
      <div className="mx-auto max-w-6xl px-6">
        <p className="font-mono text-xs uppercase tracking-[0.4em] text-primary">
          DESTAQUES
        </p>

        <h2 className="mt-6 font-display text-6xl font-black">
          Últimos artigos publicados
        </h2>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          {articles.map((article) => {
            const minutes = Math.max(
              1,
              Math.round(words(article.content) / 200),
            );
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
      </div>
    </section>
  );
}
