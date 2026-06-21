import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import { authConfig } from "./auth.config";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  // auth.ts
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        // só busca uma vez, no login
        const dbUser = await prisma.user.findUnique({
          where: { id: user.id },
          select: { role: true },
        });
        token.role = dbUser?.role ?? "READER";
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub;
        session.user.role = (token.role as string) ?? "READER";
      }
      return session;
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
