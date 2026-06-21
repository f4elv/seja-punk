import { KnowledgeLine } from "@/components/shared/knowledge-line";

export function NewsletterSection() {
  return (
    <section className="border-t border-border py-32 relative overflow-hidden">
      {/* ? fantasma de fundo */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-8 -top-8 select-none font-display text-[20rem] font-black leading-none text-foreground/5 hidden md:block"
      >
        @
      </span>

      <div className="mx-auto max-w-6xl px-6 lg:px-8 relative">
        <p className="font-mono text-xs uppercase tracking-[0.4em] text-primary">
          Em breve
        </p>

        <h2 className="mt-6 font-display text-6xl font-black leading-[0.85]">
          Newsletter
          <span className="-rotate-2 ml-4 inline-block font-logo text-primary">
            Seja Punk.
          </span>
        </h2>

        <p className="mt-8 max-w-xl text-lg text-muted-foreground leading-relaxed">
          Sem algoritmo. Sem patrocinador.
          <br />
          Só conteúdo direto na sua caixa de entrada, quando estiver pronto.
        </p>

        <KnowledgeLine className="mt-12 max-w-md" />

        <div className="mt-8 flex items-center gap-4">
          <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            Disponível em breve
          </p>
        </div>
      </div>
    </section>
  );
}
