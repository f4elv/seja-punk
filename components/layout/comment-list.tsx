"use client";

import { useActionState } from "react";
import { deleteComment } from "@/lib/actions/comments";
import Image from "next/image";

type Comment = {
  id: string;
  content: string;
  createdAt: Date;
  user: { id: string; name: string | null; image: string | null };
};

type Props = {
  comments: Comment[];
  currentUserId?: string;
  currentUserRole?: string;
  slug: string;
};

export function CommentList({
  comments,
  currentUserId,
  currentUserRole,
  slug,
}: Props) {
  if (comments.length === 0) {
    return (
      <div className="rounded-md border border-dashed border-border py-12 text-center">
        <p className="text-sm text-muted-foreground">
          Nenhum comentário ainda. Seja o primeiro.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {comments.map((comment) => (
        <CommentItem
          key={comment.id}
          comment={comment}
          canDelete={
            currentUserId === comment.user.id || currentUserRole === "ADMIN"
          }
          slug={slug}
        />
      ))}
    </div>
  );
}

function CommentItem({
  comment,
  canDelete,
  slug,
}: {
  comment: Comment;
  canDelete: boolean;
  slug: string;
}) {
  const [state, action, pending] = useActionState(deleteComment, null);

  const date = new Date(comment.createdAt).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="flex gap-3">
      {comment.user.image ? (
        <Image
          src={comment.user.image}
          alt={comment.user.name ?? "Avatar"}
          width={32}
          height={32}
          className="mt-0.5 h-8 w-8 flex-shrink-0 rounded-full border border-border"
        />
      ) : (
        <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/10 font-mono text-[11px] font-medium text-primary">
          {comment.user.name?.[0]?.toUpperCase() ?? "?"}
        </div>
      )}

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-foreground">
              {comment.user.name ?? "Anônimo"}
            </span>
            <span className="font-mono text-[10px] text-muted-foreground">
              {date}
            </span>
          </div>

          {canDelete && (
            <form action={action}>
              <input type="hidden" name="commentId" value={comment.id} />
              <input type="hidden" name="slug" value={slug} />
              <button
                type="submit"
                disabled={pending}
                className="font-mono text-[10px] text-muted-foreground transition-colors hover:text-red-500 disabled:opacity-50"
              >
                {pending ? "..." : "excluir"}
              </button>
            </form>
          )}
        </div>

        <p className="mt-1 text-sm leading-relaxed text-foreground/80">
          {comment.content}
        </p>

        {state?.error && (
          <p className="mt-1 text-xs text-red-500">{state.error}</p>
        )}
      </div>
    </div>
  );
}
