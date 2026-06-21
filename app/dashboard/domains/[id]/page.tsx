import { getDomainById } from "@/lib/queries/domain";
import { updateDomain, deleteDomain } from "@/lib/actions/domain";
import { notFound, redirect } from "next/navigation";

export default async function DomainPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const domain = await getDomainById(id);
  if (!domain) return notFound();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-border pb-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
          Domínios
        </p>
        <h1 className="mt-1 font-display text-3xl font-black tracking-tight md:text-4xl">
          {domain.name}
        </h1>
        {domain.description && (
          <p className="mt-1 text-sm text-muted-foreground">
            {domain.description}
          </p>
        )}
      </div>

      {/* Editar */}
      <div className="rounded-md border border-border bg-card p-5">
        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          Editar domínio
        </p>
        <form
          action={async (formData) => {
            "use server";
            await updateDomain({
              id: domain.id,
              name: String(formData.get("name")),
              slug: String(formData.get("slug")),
              description: String(formData.get("description")) || null,
            });
          }}
          className="space-y-3"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              name="name"
              defaultValue={domain.name}
              placeholder="Nome"
              className="rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <input
              name="slug"
              defaultValue={domain.slug}
              placeholder="slug"
              className="rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <textarea
            name="description"
            defaultValue={domain.description ?? ""}
            placeholder="Descrição (opcional)"
            rows={2}
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary resize-none"
          />
          <div className="flex justify-end">
            <button
              type="submit"
              className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-85"
            >
              Salvar alterações
            </button>
          </div>
        </form>
      </div>

      {/* Artigos */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            Artigos ({domain.articles.length})
          </p>
        </div>

        {domain.articles.length === 0 ? (
          <div className="rounded-md border border-dashed border-border py-12 text-center">
            <p className="text-sm text-muted-foreground">
              Nenhum artigo neste domínio ainda.
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-md border border-border">
            {domain.articles.map((article, i) => (
              <div
                key={article.id}
                className={`flex items-center gap-3 px-4 py-3 bg-card hover:bg-accent/40 transition-colors ${
                  i !== 0 ? "border-t border-border" : ""
                }`}
              >
                <div
                  className={`h-1.5 w-1.5 rounded-full flex-shrink-0 ${
                    article.published
                      ? "bg-green-500"
                      : "bg-muted-foreground/40"
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {article.title}
                  </p>
                  <p className="font-mono text-[11px] text-muted-foreground">
                    /{article.slug}
                  </p>
                </div>
                <span
                  className={`font-mono text-[10px] rounded-full border px-2 py-0.5 flex-shrink-0 ${
                    article.published
                      ? "border-green-500/30 text-green-500"
                      : "border-border text-muted-foreground"
                  }`}
                >
                  {article.published ? "publicado" : "rascunho"}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Zona de perigo */}
      <div className="rounded-md border border-red-500/20 bg-red-500/5 p-5">
        <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.25em] text-red-500">
          Zona de perigo
        </p>
        <p className="mb-4 text-sm text-muted-foreground">
          Deletar este domínio é permanente e não pode ser desfeito.
        </p>
        <form
          action={async () => {
            "use server";
            await deleteDomain(domain.id);
            redirect("/dashboard/domains");
          }}
        >
          <button
            type="submit"
            className="rounded-md border border-red-500/40 px-4 py-2 text-sm font-medium text-red-500 transition-colors hover:bg-red-500/10"
          >
            Deletar domínio
          </button>
        </form>
      </div>
    </div>
  );
}
