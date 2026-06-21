"use server";

import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth-guard";
import { revalidatePath } from "next/cache";

export async function deleteComment(commentId: string, userId: string) {
  await requireAdmin();
  await prisma.comment.delete({ where: { id: commentId } });
  revalidatePath(`/dashboard/users/${userId}`);
}
