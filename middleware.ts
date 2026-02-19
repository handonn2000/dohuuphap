import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
    const session = request.cookies.get("__session");
    const isLoginPage = request.nextUrl.pathname === "/admin/login";
    const isAdminRoute = request.nextUrl.pathname.startsWith("/admin");

    if (isAdminRoute) {
        if (!session && !isLoginPage) {
            // Redirect to login if trying to access admin without session
            return NextResponse.redirect(new URL("/admin/login", request.url));
        }

        if (session && isLoginPage) {
            // Redirect to dashboard if already logged in and trying to access login page
            return NextResponse.redirect(new URL("/admin/dashboard", request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/admin/:path*"],
};
