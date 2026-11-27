import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifyToken } from "@/lib/session-token";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const session = verifyToken(request.cookies.get(SESSION_COOKIE)?.value);

  const isAdminArea = pathname === "/admin" || pathname.startsWith("/admin/");
  const isPrivate =
    pathname === "/profile" ||
    pathname === "/checkout" ||
    pathname === "/orders" ||
    pathname.startsWith("/orders/");

  if (isAdminArea && !session) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  if (isAdminArea && session?.role !== "admin") {
    return NextResponse.redirect(new URL("/", request.url));
  }
  if (isPrivate && !session) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  if ((pathname === "/login" || pathname === "/register") && session) {
    return NextResponse.redirect(new URL(session.role === "admin" ? "/admin" : "/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|webp)$).*)"],
};
