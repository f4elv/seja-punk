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
