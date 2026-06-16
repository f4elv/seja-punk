import { DomainCard } from "@/components/cards/domain-card";

const domains = [
  {
    title: "Programação",
    description:
      "Backend, frontend, arquitetura, algoritmos e engenharia de software.",
    articles: 0,
    href: "/programacao",
  },
  {
    title: "Filosofia",
    description: "Lógica, ética, epistemologia e os grandes pensadores.",
    articles: 0,
    href: "/filosofia",
  },
  {
    title: "Ciência",
    description: "Física, matemática, biologia e como o mundo funciona.",
    articles: 0,
    href: "/ciencia",
  },
  {
    title: "Livros",
    description: "Resumos, análises e ideias que merecem ser revisitadas.",
    articles: 0,
    href: "/livros",
  },
  {
    title: "Música",
    description: "Produção musical, teoria, história e criatividade.",
    articles: 0,
    href: "/musica",
  },
  {
    title: "Jogos",
    description: "Game design, narrativa, tecnologia e desenvolvimento.",
    articles: 0,
    href: "/jogos",
  },
];

export function Domains() {
  return (
    <section className="border-t border-border py-32">
      <div className="mx-auto max-w-6xl px-6">
        <p className="font-mono text-xs uppercase tracking-[0.4em] text-primary">
          EXPLORE
        </p>

        <h2 className="mt-6 font-display text-6xl font-black">Domínios</h2>

        <div className="mt-20">
          {domains.map((domain) => (
            <DomainCard key={domain.title} {...domain} />
          ))}
        </div>
      </div>
    </section>
  );
}
