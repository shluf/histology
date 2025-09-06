import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { createClassSchema } from '@/lib/validators'
import { getServerSession } from 'next-auth'
import { authOptions } from '../../auth/[...nextauth]/route'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session) {
      return NextResponse.json(
        { error: 'Token tidak ditemukan' },
        { status: 401 }
      )
    }
    
    const user = session.user as any
    
    if (!user) {
      return NextResponse.json(
        { error: 'Token tidak valid' },
        { status: 401 }
      )
    }
    
    const classData = await db.class.findUnique({
      where: { id: params.id },
      include: {
        teacher: {
          select: { id: true, name: true, email: true }
        },
        students: {
          include: {
            student: {
              select: { id: true, name: true, email: true }
            }
          }
        },
        _count: {
          select: { students: true, exams: true }
        }
      }
    })
    
    if (!classData) {
      return NextResponse.json(
        { error: 'Kelas tidak ditemukan' },
        { status: 404 }
      )
    }
    
    const isTeacher = user.role === 'TEACHER' && classData.teacherId === user.id
    const isStudent = user.role === 'STUDENT' && classData.students.some(
        (s: { studentId: any }) => s.studentId === user.id
    )
    
    if (!isTeacher && !isStudent) {
      return NextResponse.json(
        { error: 'Anda tidak memiliki akses ke kelas ini' },
        { status: 403 }
      )
    }
    
    return NextResponse.json({ class: classData })
  } catch (error) {
    console.error('Get class detail error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat mengambil detail kelas' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session) {
      return NextResponse.json(
        { error: 'Token tidak ditemukan' },
        { status: 401 }
      )
    }
    
    const user = session.user as any
    
    if (!user || user.role !== 'TEACHER') {
      return NextResponse.json(
        { error: 'Hanya guru yang bisa mengupdate kelas' },
        { status: 403 }
      )
    }
    
    const body = await request.json()
    const validatedData = createClassSchema.parse(body)
    
    const existingClass = await db.class.findFirst({
      where: {
        id: params.id,
        teacherId: user.id
      }
    })
    
    if (!existingClass) {
      return NextResponse.json(
        { error: 'Kelas tidak ditemukan atau Anda tidak memiliki akses' },
        { status: 404 }
      )
    }
    
    const updatedClass = await db.class.update({
      where: { id: params.id },
      data: {
        name: validatedData.name,
        description: validatedData.description,
      },
      include: {
        _count: {
          select: { students: true }
        }
      }
    })
    
    return NextResponse.json({
      message: 'Kelas berhasil diupdate',
      class: updatedClass
    })
  } catch (error) {
    console.error('Update class error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat mengupdate kelas' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session) {
      return NextResponse.json(
        { error: 'Token tidak ditemukan' },
        { status: 401 }
      )
    }
    
    const user = session.user as any
    
    if (!user || user.role !== 'TEACHER') {
      return NextResponse.json(
        { error: 'Hanya guru yang bisa menghapus kelas' },
        { status: 403 }
      )
    }
    
    const existingClass = await db.class.findFirst({
      where: {
        id: params.id,
        teacherId: user.id
      }
    })
    
    if (!existingClass) {
      return NextResponse.json(
        { error: 'Kelas tidak ditemukan atau Anda tidak memiliki akses' },
        { status: 401 }
      )
    }
    
    await db.class.delete({
      where: { id: params.id }
    })
    
    return NextResponse.json({
      message: 'Kelas berhasil dihapus'
    })
  } catch (error) {
    console.error('Delete class error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat menghapus kelas' },
      { status: 500 }
    )
  }
}