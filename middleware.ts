import { NextResponse, type NextRequest } from "next/server";

const protectedPrefixes = [
  "/marketplace",
  "/opportunities",
  "/applications",
  "/profile",
  "/ops"
];

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const isProtected = protectedPrefixes.some((prefix) =>
    pathname.startsWith(prefix)
  );
  const isDevSignIn = pathname.startsWith("/dev/sign-in");
  const isDevSession = pathname.startsWith("/dev/session");
  const isOpsRoute = pathname.startsWith("/ops");

  if (isDevSignIn || isDevSession) {
    return NextResponse.next();
  }

  const email = request.cookies.get("verita_email")?.value;
  const role = request.cookies.get("verita_role")?.value;

  if (isProtected && (!email || !role)) {
    const url = request.nextUrl.clone();
    url.pathname = "/dev/sign-in";
    return NextResponse.redirect(url);
  }

  if (isOpsRoute && role !== "ops") {
    const url = request.nextUrl.clone();
    url.pathname = "/marketplace";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"]
};
