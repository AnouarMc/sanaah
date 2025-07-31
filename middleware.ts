import NextAuth from "next-auth";
import authConfig from "@/auth.config";
import { NextResponse } from "next/server";

const authRoutes = ["/sign-in", "/sign-up", "/forgot-password"];

const { auth } = NextAuth(authConfig);

export default auth((request) => {
  const { pathname } = request.nextUrl;
  const isLoggedIn = !!request.auth;

  if (isLoggedIn && authRoutes.some((route) => pathname.startsWith(route))) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (!isLoggedIn && pathname.startsWith("/customer")) {
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    {
      source:
        "/((?!api|_next/static|_next/image|media|fonts|favicon.ico|favicon.png).*)",
      missing: [{ type: "header", key: "next-action" }],
    },
    {
      source: "/(api|trpc)(.*)",
      missing: [{ type: "header", key: "next-action" }],
    },
  ],
};
