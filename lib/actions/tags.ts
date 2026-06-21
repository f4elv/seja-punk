"use server";

import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth-guard";
import { revalidatePath } from "next/cache";
import { slugify } from "@/lib/utils";
import { tagSchema } from "@/lib/schemas/tags";

export async function createTag(_: unknown, formData: FormData) {
  await requireAdmin();

  const parsed = tagSchema.safeParse({ name: formData.get("name") });
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const { name } = parsed.data;
  const slug = slugify(name);

  const existing = await prisma.tag.findUnique({ where: { slug } });
  if (existing) return { error: "Já existe uma tag com esse nome." };

  await prisma.tag.create({ data: { name, slug } });
  revalidatePath("/dashboard/tags");
  return { success: true };
}

export async function updateTag(_: unknown, formData: FormData) {
  await requireAdmin();

  const id = formData.get("id") as string;
  const parsed = tagSchema.safeParse({ name: formData.get("name") });
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const { name } = parsed.data;
  const slug = slugify(name);

  const conflict = await prisma.tag.findFirst({
    where: { slug, NOT: { id } },
  });
  if (conflict) return { error: "Já existe uma tag com esse nome." };

  await prisma.tag.update({ where: { id }, data: { name, slug } });
  revalidatePath("/dashboard/tags");
  return { success: true };
}

export async function deleteTag(id: string) {
  await requireAdmin();

  const tag = await prisma.tag.findFirst({
    where: { id },
    include: {
      _count: {
        select: { articles: true },
      },
    },
  });

  if (!tag) {
    return { error: "Tag não encontrada." };
  }

  if (tag._count.articles > 0) {
    return {
      error: "Não é possível excluir uma tag vinculada a artigos.",
    };
  }

  await prisma.tag.delete({
    where: { id },
  });

  revalidatePath("/dashboard/tags");
}
