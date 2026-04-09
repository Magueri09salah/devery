// middleware.js
import { NextResponse } from "next/server";

export function middleware(request) {
  // Attach the current pathname to a header so layouts can read it
  const response = NextResponse.next();
  response.headers.set("x-pathname", request.nextUrl.pathname);
  return response;
}

export const config = {
  matcher: "/admin/:path*",
};