// ============================================================
// Middleware — Route protection & role-based access
// ============================================================

import { withAuth, NextRequestWithAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req: NextRequestWithAuth) {
    const { pathname } = req.nextUrl;
    const token = req.nextauth.token;

    // Admin route protection — only role=admin can access
    if (pathname.startsWith("/admin") && token?.role !== "admin") {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    // Banned user protection
    if (token?.status === "banned") {
      return NextResponse.redirect(new URL("/login?error=banned", req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }: { token: any; req: any }) => {
        const { pathname } = req.nextUrl;

        // Allow public routes
        if (
          pathname.startsWith("/login") ||
          pathname.startsWith("/signup") ||
          pathname.startsWith("/guest") ||
          pathname.startsWith("/api/auth") ||
          pathname.startsWith("/api/users") ||
          pathname.startsWith("/api/settings") ||
          pathname === "/"
        ) {
          return true;
        }

        // All other routes require authentication
        return !!token;
      },
    },
  }
);

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/admin/:path*",
    "/settings/:path*",
    "/api/todos/:path*",
    "/api/export/:path*",
  ],
};
