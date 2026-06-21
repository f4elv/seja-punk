"use client";

import { useState, useTransition, useEffect, useRef } from "react";
import { createArticle, updateArticle } from "@/lib/actions/articles";
import { slugify } from "@/lib/utils";
import { marked } from "marked";

type Domain = { id: string; name: string; slug: string };
type Tag = { id: string; name: string; slug: string };
type Article = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  published: boolean;
  domainId: string;
  tags: { tag: Tag }[];
};

type Props = {
  domains: Domain[];
  tags: Tag[];
  article?: Article;
};

export function ArticleEditor({ domains, tags, article }: Props) {
  const isEdit = !!article;

  const [title, setTitle] = useState(article?.title ?? "");
  const [slug, setSlug] = useState(article?.slug ?? "");
  const [excerpt, setExcerpt] = useState(article?.excerpt ?? "");
  const [content, setContent] = useState(article?.content ?? "");
  const [domainId, setDomainId] = useState(
    article?.domainId ?? domains[0]?.id ?? "",
  );
  const [published, setPublished] = useState(article?.published ?? false);
  const [selectedTags, setSelectedTags] = useState<string[]>(
    article?.tags.map((t) => t.tag.id) ?? [],
  );
  const [slugManual, setSlugManual] = useState(isEdit);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [preview, setPreview] = useState<string>("");
  const previewRef = useRef<HTMLIFrameElement>(null);

  // Auto-slug
  useEffect(() => {
    if (!slugManual) setSlug(slugify(title));
  }, [title, slugManual]);

  // Preview MDX — renderiza como markdown simples via iframe srcdoc
  useEffect(() => {
    const rendered = marked.parse(content) as string;
    setPreview(rendered);
  }, [content]);

  function toggleTag(id: string) {
    setSelectedTags((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id],
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    const formData = new FormData();
    if (isEdit) formData.set("id", article.id);
    formData.set("title", title);
    formData.set("slug", slug);
    formData.set("excerpt", excerpt);
    formData.set("content", content);
    formData.set("domainId", domainId);
    formData.set("published", String(published));
    selectedTags.forEach((id) => formData.append("tagIds", id));

    startTransition(async () => {
      const result = isEdit
        ? await updateArticle(formData)
        : await createArticle(null, formData);

      if (result?.error) setError(result.error);
      else if (isEdit) setSuccess(true);
    });
  }

  const inputClass =
    "w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Metadados */}
      <div className="rounded-md border border-border bg-card p-5 space-y-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          Metadados
        </p>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Título
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Título do artigo"
              required
              className={inputClass}
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Slug
            </label>
            <input
              value={slug}
              onChange={(e) => {
                setSlug(e.target.value);
                setSlugManual(true);
              }}
              placeholder="slug-do-artigo"
              required
              className={inputClass}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Resumo
          </label>
          <input
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="Breve descrição do artigo (opcional)"
            className={inputClass}
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Domínio
            </label>
            <select
              value={domainId}
              onChange={(e) => setDomainId(e.target.value)}
              required
              className={inputClass}
            >
              {domains.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Status
            </label>
            <button
              type="button"
              onClick={() => setPublished((v) => !v)}
              className={`flex w-full items-center gap-2 rounded-md border px-3 py-2 text-sm transition-colors ${
                published
                  ? "border-green-500/40 bg-green-500/10 text-green-500"
                  : "border-border bg-background text-muted-foreground"
              }`}
            >
              <div
                className={`h-1.5 w-1.5 rounded-full ${published ? "bg-green-500" : "bg-muted-foreground/40"}`}
              />
              {published ? "Publicado" : "Rascunho"}
            </button>
          </div>
        </div>

        {/* Tags */}
        <div className="space-y-2">
          <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Tags
          </label>
          {tags.length === 0 ? (
            <p className="text-xs text-muted-foreground">
              Nenhuma tag cadastrada.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => {
                const selected = selectedTags.includes(tag.id);
                return (
                  <button
                    key={tag.id}
                    type="button"
                    onClick={() => toggleTag(tag.id)}
                    className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
                      selected
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
                    }`}
                  >
                    {tag.name}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Editor split view */}
      <div className="space-y-2">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          Conteúdo
        </p>
        <div className="grid gap-0 overflow-hidden rounded-md border border-border lg:grid-cols-2">
          {/* Editor */}
          <div className="flex flex-col border-b border-border lg:border-b-0 lg:border-r">
            <div className="border-b border-border bg-card px-4 py-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                MDX
              </span>
            </div>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="# Título&#10;&#10;Escreva em MDX..."
              required
              className="min-h-[520px] w-full resize-none bg-background p-4 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
          </div>

          {/* Preview */}

          {/* Preview — troca o iframe por uma div */}
          <div className="flex flex-col">
            <div className="border-b border-border bg-card px-4 py-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Preview
              </span>
            </div>
            <div
              dangerouslySetInnerHTML={{ __html: preview }}
              className="
      min-h-[520px] w-full bg-background p-4
      prose prose-sm max-w-none
      prose-invert
      prose-headings:font-display prose-headings:font-black prose-headings:tracking-tight
      prose-a:text-primary
      prose-blockquote:border-primary
      prose-code:bg-muted prose-code:text-foreground prose-code:rounded prose-code:px-1
      prose-pre:bg-muted
      overflow-y-auto
    "
            />
          </div>
        </div>
      </div>

      {/* Ações */}
      {error && <p className="text-sm text-red-500">{error}</p>}
      {success && (
        <p className="text-sm text-green-500">Artigo salvo com sucesso.</p>
      )}

      <div className="flex justify-end gap-2">
        <button
          type="submit"
          disabled={isPending}
          className="rounded-md bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-85 disabled:opacity-50"
        >
          {isPending
            ? "Salvando..."
            : isEdit
              ? "Salvar alterações"
              : "Criar artigo"}
        </button>
      </div>
    </form>
  );
}
