import "server-only";
import { prisma } from "@/lib/prisma";

export async function getDomains() {
  const domains = await prisma.domain.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return domains;
}

export async function getDomainById(id: string) {
  return prisma.domain.findUnique({
    where: { id },
    include: {
      articles: {
        orderBy: {
          createdAt: "desc",
        },
        select: {
          id: true,
          title: true,
          slug: true,
          published: true,
          createdAt: true,
        },
      },
    },
  });
}

export async function getDomainsWithCount() {
  return prisma.domain.findMany({
    orderBy: { name: "asc" },
    include: {
      _count: { select: { articles: { where: { published: true } } } },
    },
  });
}

export async function getDomainBySlug(slug: string) {
  return prisma.domain.findUnique({
    where: { slug },
  });
}

export async function getAllDomainSlugs() {
  return prisma.domain.findMany({ select: { slug: true } });
}

export async function getAllArticleSlugs() {
  return prisma.article.findMany({
    where: { published: true },
    select: { slug: true },
  });
}
