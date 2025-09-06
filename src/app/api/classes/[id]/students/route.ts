import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { getServerSession } from 'next-auth'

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
      where: { id: params.id }
    })
    
    if (!classData) {
      return NextResponse.json(
        { error: 'Kelas tidak ditemukan' },
        { status: 404 }
      )
    }
    
    const isTeacher = user.role === 'TEACHER' && classData.teacherId === user.id
    const isStudent = user.role === 'STUDENT'
    
    if (!isTeacher && !isStudent) {
      return NextResponse.json(
        { error: 'Anda tidak memiliki akses ke kelas ini' },
        { status: 403 }
      )
    }
    
    const students = await db.classStudent.findMany({
      where: { classId: params.id },
      include: {
        student: {
          select: { id: true, name: true, email: true }
        }
      },
      orderBy: { joinedAt: 'desc' }
    })
    
    return NextResponse.json({ students })
  } catch (error) {
    console.error('Get class students error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat mengambil data siswa' },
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
        { error: 'Hanya guru yang bisa mengeluarkan siswa' },
        { status: 403 }
      )
    }
    
    const { searchParams } = new URL(request.url)
    const studentId = searchParams.get('studentId')
    
    if (!studentId) {
      return NextResponse.json(
        { error: 'Student ID diperlukan' },
        { status: 400 }
      )
    }
    
    const classData = await db.class.findFirst({
      where: {
        id: params.id,
        teacherId: user.id
      }
    })
    
    if (!classData) {
      return NextResponse.json(
        { error: 'Kelas tidak ditemukan atau Anda tidak memiliki akses' },
        { status: 404 }
      )
    }
    
    const deleted = await db.classStudent.deleteMany({
      where: {
        classId: params.id,
        studentId: studentId
      }
    })
    
    if (deleted.count === 0) {
      return NextResponse.json(
        { error: 'Siswa tidak ditemukan dalam kelas ini' },
        { status: 404 }
      )
    }
    
    return NextResponse.json({
      message: 'Siswa berhasil dikeluarkan dari kelas'
    })
  } catch (error) {
    console.error('Remove student error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat mengeluarkan siswa' },
      { status: 500 }
    )
  }
}