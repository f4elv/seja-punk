"use client";

import { useActionState, useState } from "react";
import { createTag, updateTag, deleteTag } from "@/lib/actions/tags";
import { Pen, Trash } from "lucide-react";

type Tag = {
  id: string;
  name: string;
  slug: string;
  createdAt: Date;
  _count: { articles: number };
};

export function TagsClient({ tags }: { tags: Tag[] }) {
  const [editing, setEditing] = useState<Tag | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const [createState, createAction, createPending] = useActionState(
    createTag,
    null,
  );
  const [updateState, updateAction, updatePending] = useActionState(
    updateTag,
    null,
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-end justify-between border-b border-border pb-6">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
            Conteúdo
          </p>
          <h1 className="mt-1 font-display text-3xl font-black tracking-tight md:text-4xl">
            Tags
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {tags.length}{" "}
            {tags.length === 1 ? "tag cadastrada" : "tags cadastradas"}
          </p>
        </div>
      </div>

      {/* Formulário de criação */}
      <div className="rounded-md border border-border bg-card p-5">
        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          Nova tag
        </p>
        <form action={createAction} className="flex gap-2">
          <input
            name="name"
            placeholder="Nome da tag"
            required
            className="flex-1 rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <button
            type="submit"
            disabled={createPending}
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-85 disabled:opacity-50"
          >
            {createPending ? "Criando..." : "Criar"}
          </button>
        </form>
        {createState?.error && (
          <p className="mt-2 text-sm text-red-500">{createState.error}</p>
        )}
      </div>

      {/* Lista */}
      {tags.length === 0 ? (
        <div className="rounded-md border border-dashed border-border py-16 text-center">
          <p className="text-sm text-muted-foreground">Nenhuma tag ainda.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-md border border-border">
          {tags.map((tag, i) => (
            <div
              key={tag.id}
              className={`flex items-center gap-3 px-4 py-3 ${
                i !== 0 ? "border-t border-border" : ""
              } bg-card hover:bg-accent/40 transition-colors`}
            >
              {/* Edit inline */}
              {editing?.id === tag.id ? (
                <form action={updateAction} className="flex flex-1 gap-2">
                  <input type="hidden" name="id" value={tag.id} />
                  <input
                    name="name"
                    defaultValue={tag.name}
                    required
                    autoFocus
                    className="flex-1 rounded-md border border-border bg-background px-3 py-1.5 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <button
                    type="submit"
                    disabled={updatePending}
                    className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:opacity-85 disabled:opacity-50"
                  >
                    {updatePending ? "..." : "Salvar"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing(null)}
                    className="rounded-md border border-border px-3 py-1.5 text-xs text-muted-foreground hover:bg-accent"
                  >
                    Cancelar
                  </button>
                </form>
              ) : (
                <>
                  <div className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                  <span className="flex-1 text-sm font-medium text-foreground">
                    {tag.name}
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    {tag.slug}
                  </span>
                  <span className="rounded-full border border-border px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                    {tag._count.articles} artigo
                    {tag._count.articles !== 1 ? "s" : ""}
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setEditing(tag)}
                      className="rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
                      aria-label="Editar"
                    >
                      <Pen className="h-4 w-4" />
                    </button>

                    {confirmDelete === tag.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          onClick={async () => {
                            await deleteTag(tag.id);
                            setConfirmDelete(null);
                          }}
                          className="rounded-md bg-red-600 px-2 py-1 text-[11px] font-medium text-white hover:opacity-85"
                        >
                          Confirmar
                        </button>
                        <button
                          onClick={() => setConfirmDelete(null)}
                          className="rounded-md border border-border px-2 py-1 text-[11px] text-muted-foreground hover:bg-accent"
                        >
                          Cancelar
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setConfirmDelete(tag.id)}
                        className="rounded-md p-1.5 text-muted-foreground hover:bg-red-500/10 hover:text-red-500 transition-colors"
                        aria-label="Excluir"
                      >
                        <Trash className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}

      {updateState?.error && (
        <p className="text-sm text-red-500">{updateState.error}</p>
      )}
    </div>
  );
}
