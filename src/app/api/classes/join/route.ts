import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { z } from 'zod'
import { getServerSession } from 'next-auth'
import { authOptions } from '../../auth/[...nextauth]/route'

const joinClassSchema = z.object({
  code: z.string().length(6, 'Kode kelas harus 6 karakter'),
})

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session) {
      return NextResponse.json(
        { error: 'Token tidak ditemukan' },
        { status: 401 }
      )
    }
    
    const user = session.user as any
    
    if (!user || user.role !== 'STUDENT') {
      return NextResponse.json(
        { error: 'Hanya siswa yang bisa bergabung dengan kelas' },
        { status: 403 }
      )
    }
    
    const body = await request.json()
    const validatedData = joinClassSchema.parse(body)
    
    const classData = await db.class.findUnique({
      where: { code: validatedData.code },
      include: {
        teacher: {
          select: { name: true }
        }
      }
    })
    
    if (!classData) {
      return NextResponse.json(
        { error: 'Kelas dengan kode tersebut tidak ditemukan' },
        { status: 404 }
      )
    }
    
    const existingMembership = await db.classStudent.findUnique({
      where: {
        classId_studentId: {
          classId: classData.id,
          studentId: user.id
        }
      }
    })
    
    if (existingMembership) {
      return NextResponse.json(
        { error: 'Anda sudah bergabung dengan kelas ini' },
        { status: 400 }
      )
    }
    
    await db.classStudent.create({
      data: {
        classId: classData.id,
        studentId: user.id
      }
    })
    
    return NextResponse.json({
      message: `Berhasil bergabung dengan kelas ${classData.name}`,
      class: classData
    })
  } catch (error) {
    console.error('Join class error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat bergabung dengan kelas' },
      { status: 500 }
    )
  }
}