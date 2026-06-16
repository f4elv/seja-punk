import Link from "next/link";

import { KnowledgeLine } from "@/components/shared/knowledge-line";
import { Button } from "@/components/ui/button";
import { EditorialGrid } from "../shared/editorial-grid";

export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden">
      <EditorialGrid />

      <div className="mx-auto w-full max-w-3xl px-6 lg:px-8">
        {/* Frases superiores */}
        <div className="flex items-start justify-around gap-6">
          <p className="rotate-2 text-lg leading-7 text-muted-foreground sm:text-xl md:text-2xl">
            Questione tudo.
          </p>

          <p className="-rotate-3 text-right text-lg leading-7 text-muted-foreground sm:text-xl md:text-2xl">
            Acabe com o mundo.
          </p>
        </div>

        {/* Título */}
        <h1 className="mt-4 max-w-3xl mx-auto flex flex-col font-display font-black leading-[0.85] tracking-tight">
          <span className="text-6xl sm:text-7xl md:text-[8rem] lg:text-[9rem]">
            SEJA
          </span>

          <span className="mt-2 self-start text-primary -rotate-8 text-6xl sm:text-7xl md:mt-0 md:self-end md:text-[8rem] lg:text-[9rem]">
            PUNK
          </span>
        </h1>

        <div className="mt-4 flex w-full max-w-3xl flex-col gap-4 sm:mt-6">
          <Button size="lg" className="w-full" asChild>
            <Link href="/explorar">Explorar</Link>
          </Button>

          <Button variant="outline" size="lg" className="w-full" asChild>
            <Link href="/manifesto">Manifesto</Link>
          </Button>
        </div>
      </div>

      <span
        className="
          pointer-events-none
          absolute
          right-4
          top-20
          hidden
          rotate-[-32deg]
          font-display
          font-black
          leading-none
          text-foreground/5
          md:block
          md:text-[12rem]
          lg:right-24
          lg:top-1
          lg:text-[18rem]
        "
      >
        ?
      </span>
      <KnowledgeLine className="absolute w-full bottom-3" />
    </section>
  );
}
