"use client";

import { useActionState, useRef, useEffect } from "react";
import { createComment } from "@/lib/actions/comments";
import Image from "next/image";

type Props = {
  articleId: string;
  slug: string;
  user: { name?: string | null; image?: string | null };
};

export function CommentForm({ articleId, slug, user }: Props) {
  const [state, action, pending] = useActionState(createComment, null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.success) formRef.current?.reset();
  }, [state]);

  return (
    <form ref={formRef} action={action} className="flex gap-3">
      <input type="hidden" name="articleId" value={articleId} />
      <input type="hidden" name="slug" value={slug} />

      {user.image ? (
        <Image
          src={user.image}
          alt={user.name ?? "Avatar"}
          width={32}
          height={32}
          className="mt-1 h-8 w-8 flex-shrink-0 rounded-full border border-border"
        />
      ) : (
        <div className="mt-1 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 font-mono text-[11px] font-medium text-primary">
          {user.name?.[0]?.toUpperCase() ?? "?"}
        </div>
      )}

      <div className="flex flex-1 flex-col gap-2">
        <textarea
          name="content"
          placeholder="Escreva um comentário..."
          required
          rows={3}
          className="w-full resize-none rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
        />
        {state?.error && <p className="text-xs text-red-500">{state.error}</p>}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={pending}
            className="rounded-md cursor-pointer bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-85 disabled:opacity-50"
          >
            {pending ? "Enviando..." : "Comentar"}
          </button>
        </div>
      </div>
    </form>
  );
}
