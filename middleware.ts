import { NextRequest, NextResponse } from "next/server"

const protectedRoutes = ["/dashboard", "/app", "/settings", "/recipes", "/methods", "/history"]

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  const isProtected = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  )

  if (!isProtected) {
    return NextResponse.next()
  }

  // Check for Auth.js session cookie directly (avoids importing auth
  // which would exceed the 1 MB edge middleware size limit)
  const sessionToken =
    request.cookies.get("authjs.session-token")?.value ||
    request.cookies.get("__Secure-authjs.session-token")?.value

  if (!sessionToken) {
    const loginUrl = new URL("/login", request.url)
    loginUrl.searchParams.set("callbackUrl", pathname)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard/:path*", "/app/:path*", "/settings/:path*", "/recipes/:path*", "/methods/:path*", "/history/:path*"],
}
