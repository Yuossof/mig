import { NextResponse, type NextRequest } from "next/server";
import { decrypt } from "@/lib/auth";

const protectedPageRoutes = ["/dashboard"];
const protectedApiRoutes = ["/api/admin"];

async function getSessionFromRequest(req: NextRequest) {
  const sessionCookie = req.cookies.get("session")?.value;
  return decrypt(sessionCookie);
}

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const session = await getSessionFromRequest(req);
  const isAuthenticated = !!session?.userId;

  const isProtectedPage = protectedPageRoutes.some((r) => pathname.startsWith(r));
  const isProtectedApi = protectedApiRoutes.some((r) => pathname.startsWith(r));
  const isLoginPage = pathname === "/login";

  if (isProtectedPage && !isAuthenticated) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (isLoginPage && isAuthenticated) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  if (isProtectedApi && !isAuthenticated) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.png$).*)",
  ],
};
