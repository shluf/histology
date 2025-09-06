import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "../[...nextauth]/route"

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session) {
      return NextResponse.json(
        { error: "Tidak ada sesi aktif" },
        { status: 401 }
      )
    }
    
    return NextResponse.json({
      user: session.user,
      message: "Sesi aktif"
    })
  } catch (error) {
    console.error("Get user error:", error)
    return NextResponse.json(
      { error: "Terjadi kesalahan saat mengambil data user" },
      { status: 500 }
    )
  }
}
