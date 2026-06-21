import { getUserById } from "@/lib/queries/users";
import { deleteComment } from "@/lib/actions/users";
import { notFound } from "next/navigation";
import { Trash } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type Props = { params: Promise<{ id: string }> };

export default async function UserPage({ params }: Props) {
  const { id } = await params;
  const user = await getUserById(id);
  if (!user) return notFound();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-border pb-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
          Usuários
        </p>
        <div className="mt-3 flex items-center gap-3">
          {user.image ? (
            <Image
              src={user.image}
              alt={user.name ?? "Avatar"}
              width={40}
              height={40}
              className="rounded-full border border-border"
            />
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-mono text-sm font-medium text-primary">
              {user.name?.[0]?.toUpperCase() ?? "?"}
            </div>
          )}
          <div>
            <h1 className="font-display text-2xl font-black tracking-tight">
              {user.name ?? "Sem nome"}
            </h1>
            <p className="font-mono text-[11px] text-muted-foreground">
              {user.email}
            </p>
          </div>
          <span
            className={`ml-auto font-mono text-[10px] rounded-full border px-2 py-0.5 ${
              user.role === "ADMIN"
                ? "border-primary/40 text-primary"
                : "border-border text-muted-foreground"
            }`}
          >
            {user.role}
          </span>
        </div>
        <p className="mt-2 font-mono text-[10px] text-muted-foreground">
          membro desde{" "}
          {new Date(user.createdAt).toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "long",
            year: "numeric",
          })}
        </p>
      </div>

      {/* Comentários */}
      <div className="space-y-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          Comentários ({user.comments.length})
        </p>

        {user.comments.length === 0 ? (
          <div className="rounded-md border border-dashed border-border py-12 text-center">
            <p className="text-sm text-muted-foreground">
              Nenhum comentário ainda.
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-md border border-border">
            {user.comments.map((comment, i) => (
              <div
                key={comment.id}
                className={`flex items-center gap-3 px-4 py-3 bg-card ${
                  i !== 0 ? "border-t border-border" : ""
                }`}
              >
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/artigos/${comment.article.slug}`}
                      className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary hover:opacity-70 transition-opacity truncate"
                    >
                      {comment.article.title}
                    </Link>
                    <span className="font-mono text-[10px] text-muted-foreground flex-shrink-0">
                      {new Date(comment.createdAt).toLocaleDateString("pt-BR")}
                    </span>
                  </div>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    {comment.content}
                  </p>
                </div>

                <form
                  action={async () => {
                    "use server";
                    await deleteComment(comment.id, user.id);
                  }}
                >
                  <button
                    type="submit"
                    className="shrink-0 rounded-md p-1.5 text-muted-foreground hover:bg-red-500/10 hover:text-red-500 transition-colors"
                    aria-label="Deletar comentário"
                  >
                    <Trash className="h-4 w-4" />
                  </button>
                </form>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
