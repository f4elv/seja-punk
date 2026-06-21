"use server";

import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth-guard";
import { revalidatePath } from "next/cache";
import { slugify } from "@/lib/utils";
import { z } from "zod";
import { redirect } from "next/navigation";

const articleSchema = z.object({
  title: z.string().min(1, "Título obrigatório"),
  slug: z.string().min(1, "Slug obrigatório"),
  excerpt: z.string().optional(),
  content: z.string().min(1, "Conteúdo obrigatório"),
  domainId: z.string().min(1, "Domínio obrigatório"),
  published: z.boolean().default(false),
  tagIds: z.array(z.string()).default([]),
});

export async function createArticle(_: unknown, formData: FormData) {
  await requireAdmin();

  const parsed = articleSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug") || slugify(String(formData.get("title"))),
    excerpt: formData.get("excerpt") || undefined,
    content: formData.get("content"),
    domainId: formData.get("domainId"),
    published: formData.get("published") === "true",
    tagIds: formData.getAll("tagIds"),
  });

  if (!parsed.success) return { error: parsed.error.errors[0].message };

  const { tagIds, ...data } = parsed.data;

  const existing = await prisma.article.findUnique({
    where: { slug: data.slug },
  });
  if (existing) return { error: "Já existe um artigo com esse slug." };

  const article = await prisma.article.create({
    data: {
      ...data,
      tags: {
        create: tagIds.map((tagId) => ({ tagId })),
      },
    },
  });

  revalidatePath("/dashboard/articles");
  redirect(`/dashboard/articles/${article.id}`);
}

export async function updateArticle(formData: FormData) {
  await requireAdmin();

  const id = String(formData.get("id"));

  const parsed = articleSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug"),
    excerpt: formData.get("excerpt") || undefined,
    content: formData.get("content"),
    domainId: formData.get("domainId"),
    published: formData.get("published") === "true",
    tagIds: formData.getAll("tagIds"),
  });

  if (!parsed.success) return { error: parsed.error.errors[0].message };

  const { tagIds, ...data } = parsed.data;

  const conflict = await prisma.article.findFirst({
    where: { slug: data.slug, NOT: { id } },
  });
  if (conflict) return { error: "Já existe um artigo com esse slug." };

  await prisma.article.update({
    where: { id },
    data: {
      ...data,
      tags: {
        deleteMany: {},
        create: tagIds.map((tagId) => ({ tagId })),
      },
    },
  });

  revalidatePath("/dashboard/articles");
  revalidatePath(`/dashboard/articles/${id}`);
  return { success: true };
}

export async function deleteArticle(id: string) {
  await requireAdmin();
  await prisma.article.delete({ where: { id } });
  revalidatePath("/dashboard/articles");
  redirect("/dashboard/articles");
}
