import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "../auth/[...nextauth]/route"
import { db } from "@/lib/db"
import { createClassSchema } from "@/lib/validators"
import { generateClassCode } from "@/lib/utils"

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user) {
      return NextResponse.json(
        { error: "Tidak ada sesi aktif" },
        { status: 401 }
      )
    }
    
    const userId = session.user.id
    const userRole = session.user.role
    
    let classes
    
    if (userRole === "TEACHER") {
      classes = await db.class.findMany({
        where: { teacherId: userId },
        include: {
          _count: {
            select: { students: true }
          }
        },
        orderBy: { createdAt: "desc" }
      })
    } else {
      classes = await db.class.findMany({
        where: {
          students: {
            some: { studentId: userId }
          }
        },
        include: {
          teacher: {
            select: { name: true }
          },
          _count: {
            select: { students: true }
          }
        },
        orderBy: { createdAt: "desc" }
      })
    }
    
    return NextResponse.json({ classes })
  } catch (error) {
    console.error("Get classes error:", error)
    return NextResponse.json(
      { error: "Terjadi kesalahan saat mengambil data kelas" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user) {
      return NextResponse.json(
        { error: "Tidak ada sesi aktif" },
        { status: 401 }
      )
    }
    
    const userId = session.user.id
    const userRole = session.user.role
    
    if (userRole !== "TEACHER") {
      return NextResponse.json(
        { error: "Hanya guru yang bisa membuat kelas" },
        { status: 403 }
      )
    }
    
    const body = await request.json()
    const validatedData = createClassSchema.parse(body)
    
    let classCode: string
    let isUnique = false
    
    while (!isUnique) {
      classCode = generateClassCode()
      const existingClass = await db.class.findUnique({
        where: { code: classCode }
      })
      if (!existingClass) {
        isUnique = true
      }
    }
    
    const newClass = await db.class.create({
      data: {
        name: validatedData.name,
        description: validatedData.description,
        code: classCode!,
        teacherId: userId,
      },
      include: {
        _count: {
          select: { students: true }
        }
      }
    })
    
    return NextResponse.json({
      message: "Kelas berhasil dibuat",
      class: newClass
    })
  } catch (error) {
    console.error("Create class error:", error)
    return NextResponse.json(
      { error: "Terjadi kesalahan saat membuat kelas" },
      { status: 500 }
    )
  }
}
