import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { getToken } from "next-auth/jwt"

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  const publicPaths = ["/", "/login", "/register"]
  
  if (publicPaths.includes(pathname)) {
    return NextResponse.next()
  }
  
  const token = await getToken({ 
    req: request,
    secret: process.env.NEXTAUTH_SECRET 
  })
  
  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url))
  }
  
  // Check role-based access
  if (pathname.startsWith("/dashboard/teacher") && token.role !== "TEACHER") {
    return NextResponse.redirect(new URL("/dashboard/student", request.url))
  }
  
  if (pathname.startsWith("/dashboard/student") && token.role !== "STUDENT") {
    return NextResponse.redirect(new URL("/dashboard/teacher", request.url))
  }
  
  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
