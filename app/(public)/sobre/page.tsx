import { EditorialGrid } from "@/components/shared/editorial-grid";
import { KnowledgeLine } from "@/components/shared/knowledge-line";
import { BackButton } from "@/components/shared/back-button";

export default function SobrePage() {
  return (
    <div className="relative min-h-screen">
      <EditorialGrid />

      <section className="relative mx-auto max-w-3xl px-6 py-16 lg:px-8">
        <BackButton className="mb-10" />

        <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-primary">
          Sobre
        </p>

        <h1 className="mt-4 font-display text-6xl font-black leading-[0.85] tracking-tight sm:text-7xl">
          QUEM
          <span className="-rotate-3 ml-3 inline-block text-primary">
            SOU EU
          </span>
        </h1>

        <KnowledgeLine className="my-12" />

        <div className="space-y-8 text-lg leading-relaxed text-foreground/80">
          <p>
            Olá, eu sou o{" "}
            <span className="font-display font-black text-foreground">R.R</span>
            , um mlk meio punk que ama aprender coisas novas e sonha em ajudar
            as pessoas usando o próprio conhecimento. Como qualquer brasileiro
            médio eu tive uma vida conturbada, não terminei o ensino médio e
            odeio o sistema educacional brasileiro.
          </p>

          <p>
            Meu objetivo principal com esse blog, obviamente, é escrever,
            escrever sobre tudo aquilo que gosto e me chama atenção mas
            principalmente{" "}
            <span className="text-foreground">
              filosofia, física, matemática, música, jogos, literatura
            </span>{" "}
            e talvez quando achar necessário sobre atualidades, política e etc.
            Quero escrever sobre tudo isso porque nunca concordei com a
            fragmentação da ciência e do conhecimento, numa era onde ser genial
            é saber muito sobre só uma coisa — eu quero saber um pouco sobre
            tudo para compartilhar aqui com vocês.
          </p>

          <p>
            Alguns dias atrás tive uma conversa com a minha namorada com uma
            pergunta bem direta:{" "}
            <span className="font-display font-black text-primary">
              "Pra que caralhos eu estudo tanto?"
            </span>{" "}
            E a resposta dela foi absurdamente incrível:
          </p>
          <blockquote className="border-l-2 border-primary pl-6 py-2 my-10">
            <p className="text-xl italic text-foreground">
              "Você não precisa ser um pensador que vai mudar o mundo, você
              precisa ajudar uma pessoa só. Se algum filho da puta ler o que
              você escreveu e isso ajudar ele, todos os seus anos de estudo
              terão valido a pena, porque você mudou o mundo de alguém."
            </p>
          </blockquote>
          <p>Eu te amo meu bem.</p>

          <p>
            No final quero mostrar que você que tá lendo isso pode ser o que
            quiser e nem eu nem ninguém desse mundo pode te dizer o contrário.
            Foda-se se você não terminou a escola. Foda-se se você não tem uma
            faculdade. Foda-se se você se acha burro. Se algo te incomoda, vai
            lá e muda. Toda revolução começa nos estudos, e todo mundo precisa
            se revolucionar alguma hora.
          </p>
        </div>

        <KnowledgeLine className="my-12" />

        <div className="flex items-end justify-between">
          <div>
            <p className="font-mono text-sm tracking-[0.1rem] text-muted-foreground">
              Acabe com o mundo
            </p>
            <p className="mt-1 inline-block -rotate-2 font-logo text-3xl text-primary">
              Seja Punk
            </p>
          </div>
          <p className="font-mono text-2xl uppercase tracking-[0.3em] text-foreground">
            R.R
          </p>
        </div>
      </section>
    </div>
  );
}
