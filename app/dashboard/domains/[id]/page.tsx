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
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-bold">Domínio</h1>
        <p className="text-sm text-gray-500">
          Gerencie informações e artigos deste domínio
        </p>
      </div>

      {/* EDIT DOMAIN */}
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
        className="space-y-3 border rounded p-4 max-w-md"
      >
        <h2 className="font-semibold">Editar domínio</h2>

        <input
          name="name"
          defaultValue={domain.name}
          placeholder="Nome"
          className="w-full border p-2"
        />

        <input
          name="slug"
          defaultValue={domain.slug}
          placeholder="Slug"
          className="w-full border p-2"
        />

        <textarea
          name="description"
          defaultValue={domain.description ?? ""}
          placeholder="Descrição"
          className="w-full border p-2"
        />

        <button className="bg-black text-white px-4 py-2">
          Salvar alterações
        </button>
      </form>

      {/* DELETE DOMAIN */}
      <form
        action={async () => {
          "use server";

          await deleteDomain(domain.id);
          redirect("/dashboard/domains");
        }}
      >
        <button className="text-red-500 text-sm">Deletar domínio</button>
      </form>

      {/* ARTICLES */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">
          Artigos ({domain.articles.length})
        </h2>

        {domain.articles.length === 0 ? (
          <p className="text-sm text-gray-500">
            Nenhum artigo neste domínio ainda.
          </p>
        ) : (
          <div className="space-y-2">
            {domain.articles.map((article) => (
              <div
                key={article.id}
                className="border rounded p-3 flex justify-between items-center"
              >
                <div>
                  <p className="font-medium">{article.title}</p>
                  <p className="text-xs text-gray-500">/{article.slug}</p>
                </div>

                <span
                  className={`text-xs ${
                    article.published ? "text-green-600" : "text-gray-400"
                  }`}
                >
                  {article.published ? "Publicado" : "Rascunho"}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
