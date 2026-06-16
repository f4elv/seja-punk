import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import { authConfig } from "./auth.config";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  callbacks: {
    ...authConfig.callbacks,
    async jwt({ token }) {
      if (!token.sub) return token;

      const user = await prisma.user.findUnique({
        where: { id: token.sub },
        select: { role: true },
      });

      if (user) token.role = user.role;
      return token;
    },
  },
  events: {
    async createUser({ user }) {
      const isAdmin = user.email === process.env.ADMIN_EMAIL;
      await prisma.user.update({
        where: { id: user.id },
        data: { role: isAdmin ? "ADMIN" : "READER" },
      });
    },
  },
});
