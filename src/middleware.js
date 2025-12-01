export const dynamic = "force-dynamic";

import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

const COOKIE_NAME = "aldayaa_admin";
const JWT_SECRET = process.env.ADMIN_JWT_SECRET || "aldayaa-secret";

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Allow login always
  if (pathname.startsWith("/admin/login")) {
    return NextResponse.next();
  }

  // Protect /admin
  if (pathname.startsWith("/admin")) {
    const cookie = request.cookies.get(COOKIE_NAME);

    console.log("MW Cookie:", cookie?.value); // ← Debug

    if (!cookie) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }

    try {
      jwt.verify(cookie.value, JWT_SECRET);
      return NextResponse.next();
    } catch {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/(.*)/admin/:path*", // <- Parallel routes fix
  ],
};
