"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const commentSchema = z.object({
  content: z
    .string()
    .min(1, "Comentário vazio.")
    .max(1000, "Máximo 1000 caracteres."),
  articleId: z.string().min(1),
  slug: z.string().min(1),
});

export async function createComment(_: unknown, formData: FormData) {
  const session = await auth();
  if (!session?.user?.id)
    return { error: "Você precisa estar logado para comentar." };

  const parsed = commentSchema.safeParse({
    content: formData.get("content"),
    articleId: formData.get("articleId"),
    slug: formData.get("slug"),
  });

  if (!parsed.success) return { error: parsed.error.errors[0].message };

  const { content, articleId, slug } = parsed.data;

  await prisma.comment.create({
    data: { content, articleId, userId: session.user.id },
  });

  revalidatePath(`/artigos/${slug}`);
  return { success: true };
}

export async function deleteComment(_: unknown, formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) return { error: "Não autorizado." };

  const commentId = String(formData.get("commentId"));
  const slug = String(formData.get("slug"));

  const comment = await prisma.comment.findUnique({ where: { id: commentId } });
  if (!comment) return { error: "Comentário não encontrado." };

  const isOwner = comment.userId === session.user.id;
  const isAdmin = session.user.role === "ADMIN";

  if (!isOwner && !isAdmin) return { error: "Sem permissão." };

  await prisma.comment.delete({ where: { id: commentId } });
  revalidatePath(`/artigos/${slug}`);
  return { success: true };
}
