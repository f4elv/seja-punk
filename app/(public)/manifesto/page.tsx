import { EditorialGrid } from "@/components/shared/editorial-grid";
import { KnowledgeLine } from "@/components/shared/knowledge-line";
import { BackButton } from "@/components/shared/back-button";

export default function ManifestoPage() {
  return (
    <div className="relative min-h-screen">
      <EditorialGrid />

      <section className="relative mx-auto max-w-3xl px-6 py-24 lg:px-8">
        <BackButton className="mb-12" />
        <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-primary">
          Manifesto
        </p>

        <div className="mt-16 space-y-6">
          <div className="space-y-1">
            <p className="text-xl text-muted-foreground">
              O Mundo quer que você consuma
            </p>
            <p className="font-display text-3xl font-black tracking-tight">
              Eu quero que você pense
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-xl text-muted-foreground">O Mundo cria muros</p>
            <p className="font-display text-3xl font-black tracking-tight">
              Eu te ajudo a construir a ponte
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-xl text-muted-foreground">O Mundo te bate</p>
            <p className="font-display text-3xl font-black tracking-tight">
              Nós batemos de volta
            </p>
          </div>

          <KnowledgeLine className="py-6" />

          <p className="text-xl leading-relaxed text-muted-foreground">
            Questionar é mais importante que decorar
          </p>
          <p className="text-xl leading-relaxed text-muted-foreground">
            Entender é mais importante que repetir
          </p>
          <p className="text-xl leading-relaxed text-muted-foreground">
            Nós não acreditamos no sistema
          </p>

          <KnowledgeLine className="py-6" />

          <div className="space-y-2">
            <p className="font-display text-4xl font-black tracking-tight">
              Seja curioso
            </p>
            <p className="font-display text-4xl font-black tracking-tight">
              Seja inquieto
            </p>
            <p className="font-display text-4xl font-black tracking-tight text-primary">
              Seja o filho da puta que incomoda
            </p>
          </div>

          <KnowledgeLine className="py-6" />

          <div className="space-y-2">
            <p className="font-display text-5xl font-black leading-[0.85] tracking-tight sm:text-6xl">
              Acabe com o Mundo
            </p>
            <p className="font-display text-5xl font-black leading-[0.85] tracking-tight text-primary -rotate-3 inline-block sm:text-6xl">
              Seja Punk.
            </p>
          </div>
        </div>
      </section>

      {/* ? fantasma */}
      <span
        aria-hidden
        className="pointer-events-none fixed right-4 top-20 hidden select-none -rotate-12 font-display text-[18rem] font-black leading-none text-foreground/5 md:block"
      >
        ?
      </span>
    </div>
  );
}
