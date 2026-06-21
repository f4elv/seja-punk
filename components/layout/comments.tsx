import { auth } from "@/auth";
import { getCommentsByArticle } from "@/lib/queries/comments";
import { CommentForm } from "@/components/layout/comment-form";
import { CommentList } from "@/components/layout/comment-list";

type Props = { articleId: string; slug: string };

export async function Comments({ articleId, slug }: Props) {
  const [session, comments] = await Promise.all([
    auth(),
    getCommentsByArticle(articleId),
  ]);

  return (
    <section className="pt-12">
      <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-primary">
        Revolução do pensamento
      </p>
      <h2 className="mt-2 font-display text-3xl font-black tracking-tight">
        {comments.length} {comments.length === 1 ? "comentário" : "comentários"}
      </h2>

      <div className="mt-8">
        {session?.user ? (
          <CommentForm articleId={articleId} slug={slug} user={session.user} />
        ) : (
          <div className="rounded-md border border-dashed border-border p-6 text-center">
            <p className="text-sm text-muted-foreground">
              Faça{" "}
              <a
                href="/login"
                className="text-primary hover:opacity-70 transition-opacity"
              >
                login
              </a>{" "}
              para participar da discussão.
            </p>
          </div>
        )}
      </div>

      <div className="mt-10">
        <CommentList
          comments={comments}
          currentUserId={session?.user?.id}
          currentUserRole={session?.user?.role as string}
          slug={slug}
        />
      </div>
    </section>
  );
}
