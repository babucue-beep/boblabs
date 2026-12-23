import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  if (!request.nextUrl.pathname.startsWith("/control")) {
    return NextResponse.next();
  }

  // Allow the login page itself
  if (request.nextUrl.pathname === "/control/login") {
    return NextResponse.next();
  }

  const session = request.cookies.get("boblabs_control")?.value;
  const validKey = process.env.BOBLABS_CONTROL_KEY;

  if (!validKey || session !== validKey) {
    return NextResponse.redirect(new URL("/control/login", request.url));
  }

  const response = NextResponse.next();
  response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  return response;
}

export const config = {
  matcher: ["/control/:path*"],
};
