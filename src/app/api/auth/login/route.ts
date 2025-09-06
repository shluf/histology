import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  // Redirect to NextAuth login
  return NextResponse.redirect(new URL("/api/auth/signin", request.url))
}
