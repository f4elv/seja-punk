import { prisma } from "@/lib/prisma";

export async function getUsers({
  page = 1,
  perPage = 20,
}: {
  page?: number;
  perPage?: number;
}) {
  const [users, total] = await Promise.all([
    prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * perPage,
      take: perPage,
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        role: true,
        createdAt: true,
        _count: { select: { comments: true } },
      },
    }),
    prisma.user.count(),
  ]);

  return { users, total, totalPages: Math.ceil(total / perPage) };
}

export async function getUserById(id: string) {
  return prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      email: true,
      image: true,
      role: true,
      createdAt: true,
      comments: {
        orderBy: { createdAt: "desc" },
        include: {
          article: { select: { title: true, slug: true } },
        },
      },
    },
  });
}
