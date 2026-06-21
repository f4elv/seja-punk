import { prisma } from "@/lib/prisma";

export async function getArticles() {
  return prisma.article.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      domain: { select: { name: true, slug: true } },
      tags: { include: { tag: { select: { id: true, name: true } } } },
    },
  });
}

export async function getArticleById(id: string) {
  return prisma.article.findUnique({
    where: { id },
    include: {
      domain: true,
      tags: { include: { tag: true } },
    },
  });
}

export async function getPublishedArticles() {
  return prisma.article.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
    include: {
      domain: { select: { id: true, name: true, slug: true } },
      tags: {
        include: { tag: { select: { id: true, name: true, slug: true } } },
      },
    },
  });
}

export async function getArticleBySlug(slug: string) {
  return prisma.article.findUnique({
    where: { slug, published: true },
    include: {
      domain: { select: { id: true, name: true, slug: true } },
      tags: {
        include: { tag: { select: { id: true, name: true, slug: true } } },
      },
    },
  });
}

export async function getArticlesByDomain(domainSlug: string) {
  return prisma.article.findMany({
    where: { published: true, domain: { slug: domainSlug } },
    orderBy: { createdAt: "desc" },
    include: {
      domain: { select: { name: true, slug: true } },
      tags: { include: { tag: { select: { name: true, slug: true } } } },
    },
  });
}
