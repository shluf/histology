import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  // Redirect to NextAuth logout
  return NextResponse.redirect(new URL("/api/auth/signout", request.url))
}
