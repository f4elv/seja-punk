import { ArticleCard } from "@/components/cards/article-card";

const articles = [
  {
    title: "O que realmente é um algoritmo?",
    description:
      "Uma visão intuitiva sobre algoritmos antes mesmo de escrever código.",
    readingTime: "8 min",
    domain: "Programação",
    href: "/artigos/algoritmos",
  },
  {
    title: "Por que questionamos tudo?",
    description: "A curiosidade como motor da filosofia e da ciência.",
    readingTime: "6 min",
    domain: "Filosofia",
    href: "/artigos/questionar",
  },
  {
    title: "Como aprendemos coisas difíceis",
    description: "Os mecanismos cognitivos por trás do aprendizado profundo.",
    readingTime: "10 min",
    domain: "Ciência",
    href: "/artigos/aprendizado",
  },
];

export function FeaturedArticles() {
  return (
    <section className="border-t border-border py-32">
      <div className="mx-auto max-w-6xl px-6">
        <p className="font-mono text-xs uppercase tracking-[0.4em] text-primary">
          DESTAQUES
        </p>

        <h2 className="mt-6 font-display text-6xl font-black">
          Comece por aqui
        </h2>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard key={article.title} {...article} />
          ))}
        </div>
      </div>
    </section>
  );
}
