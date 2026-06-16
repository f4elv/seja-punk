import NextAuth from "next-auth";
import { authConfig } from "@/auth.config";
import { NextRequest, NextResponse } from "next/server";

const { auth } = NextAuth(authConfig);

export default auth((req: NextRequest) => {
  const isLoggedIn = !!(req as any).auth;
  const isAdmin = (req as any).auth?.user?.role === "ADMIN";
  const isDashboard = req.nextUrl.pathname.startsWith("/dashboard");

  if (isDashboard && (!isLoggedIn || !isAdmin)) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/dashboard/:path*"],
};
