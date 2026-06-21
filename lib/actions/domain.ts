"use server";

import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth-guard";
import { createDomainSchema, updateDomainSchema } from "@/lib/schemas/domain";

export async function createDomain(_prev: unknown, formData: FormData) {
  await requireAdmin();

  const parsed = createDomainSchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug"),
    description: formData.get("description") || undefined,
  });

  if (!parsed.success) {
    return { error: "Dados inválidos" };
  }

  const { name, slug, description } = parsed.data;

  const exists = await prisma.domain.findUnique({ where: { slug } });
  if (exists) return { error: "Já existe um domínio com esse slug" };

  await prisma.domain.create({ data: { name, slug, description } });

  return { success: true };
}

export async function updateDomain(data: {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
}) {
  await requireAdmin();
  await prisma.domain.update({
    where: { id: data.id },
    data: {
      name: data.name,
      slug: data.slug,
      description: data.description,
    },
  });

  return { success: true };
}

export async function deleteDomain(id: string) {
  await requireAdmin();
  const hasArticles = await prisma.article.findFirst({
    where: { domainId: id },
  });

  if (hasArticles) {
    return { error: "Domínio possui artigos vinculados" };
  }

  await prisma.domain.delete({
    where: { id },
  });

  return { success: true };
}
