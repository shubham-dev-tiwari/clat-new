import { auth } from "@/lib/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const isAuth = !!req.auth;
  const path = req.nextUrl.pathname;
  
  const isAuthPage = path.startsWith("/login") || path.startsWith("/register");
  const isProtected = 
    path.startsWith("/practice") || 
    path.startsWith("/daily-target") ||
    path.startsWith("/real-test") ||
    path.startsWith("/progress") ||
    path.startsWith("/settings") ||
    path.startsWith("/bookmarks") ||
    path.startsWith("/ai-assistant");

  if (isProtected && !isAuth) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  if (isAuthPage && isAuth) {
    return NextResponse.redirect(new URL("/practice", req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
