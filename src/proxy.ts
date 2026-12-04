import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// The old Google Sites used capitalised paths like /Tours/winelands-tour. Route matching ignores case,
// so a next.config redirect from /Tours to /tours loops. Check the exact case here instead.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname.startsWith("/Tours/")) {
    const url = request.nextUrl.clone();
    url.pathname = "/tours/" + pathname.slice("/Tours/".length);
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/Tours/:path*",
};
