'use client'

import { useParams } from 'next/navigation'
import { useClassDetail } from '@/hooks/useClass'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Copy, Users, BookOpen, Settings, ArrowLeft, CheckCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import Link from 'next/link'

export default function ClassDetailPage() {
  const params = useParams()
  const router = useRouter()
  const classId = params.id as string
  const [copied, setCopied] = useState(false)
  
  const { classDetail, students, isLoading, error } = useClassDetail(classId)

  const copyClassCode = async () => {
    if (!classDetail) return
    
    try {
      await navigator.clipboard.writeText(classDetail.code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Memuat detail kelas...</p>
        </div>
      </div>
    )
  }

  if (error || !classDetail) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-lg shadow">
          <p className="text-red-600 mb-4">{error || 'Kelas tidak ditemukan'}</p>
          <Button onClick={() => router.back()}>
            Kembali
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={() => router.back()}
              className="p-2"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900">
                {classDetail.name}
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                {classDetail.description || 'Tidak ada deskripsi'}
              </p>
            </div>
            <Button variant="outline">
              <Settings className="h-4 w-4 mr-2" />
              Pengaturan
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Class Info */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Class Code Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Copy className="h-5 w-5" />
                  Kode Kelas
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between bg-blue-50 p-4 rounded-lg">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">
                      Bagikan kode ini kepada siswa untuk bergabung:
                    </p>
                    <p className="text-2xl font-mono font-bold text-blue-600">
                      {classDetail.code}
                    </p>
                  </div>
                  <Button
                    onClick={copyClassCode}
                    variant={copied ? "default" : "outline"}
                    className="ml-4"
                  >
                    {copied ? (
                      <>
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Tersalin
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 mr-2" />
                        Salin Kode
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recent Students */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Siswa Terbaru
                </CardTitle>
              </CardHeader>
              <CardContent>
                {students.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">
                    Belum ada siswa yang bergabung
                  </p>
                ) : (
                  <div className="space-y-3">
                    {students.slice(0, 5).map((student: any) => (
                      <div
                        key={student.id}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <div>
                          <p className="font-medium">{student.student.name}</p>
                          <p className="text-sm text-gray-500">
                            {student.student.email}
                          </p>
                        </div>
                        <p className="text-xs text-gray-400">
                          {new Date(student.joinedAt).toLocaleDateString('id-ID')}
                        </p>
                      </div>
                    ))}
                    
                    {students.length > 5 && (
                      <div className="text-center pt-2">
                        <Link href={`/dashboard/teacher/classes/${classId}/students`}>
                          <Button variant="outline" size="sm">
                            Lihat Semua Siswa
                          </Button>
                        </Link>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Statistik</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Total Siswa</span>
                  <span className="font-semibold">{classDetail._count.students}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Total Ujian</span>
                  <span className="font-semibold">{classDetail._count.exams}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Dibuat</span>
                  <span className="font-semibold">
                    {new Date(classDetail.createdAt).toLocaleDateString('id-ID')}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Aksi Cepat</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href={`/dashboard/teacher/classes/${classId}/students`}>
                  <Button variant="outline" className="w-full justify-start">
                    <Users className="h-4 w-4 mr-2" />
                    Kelola Siswa
                  </Button>
                </Link>
                
                <Link href={`/dashboard/teacher/exams/create?classId=${classId}`}>
                  <Button variant="outline" className="w-full justify-start">
                    <BookOpen className="h-4 w-4 mr-2" />
                    Buat Ujian
                  </Button>
                </Link>
                
                <Link href={`/dashboard/teacher/results?classId=${classId}`}>
                  <Button variant="outline" className="w-full justify-start">
                    <BookOpen className="h-4 w-4 mr-2" />
                    Lihat Hasil
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}