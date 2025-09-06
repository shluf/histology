'use client'

import { useParams } from 'next/navigation'
import { useClassDetail } from '@/hooks/useClass'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, BookOpen, ArrowLeft, Calendar } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function StudentClassDetailPage() {
  const params = useParams()
  const router = useRouter()
  const classId = params.id as string
  
  const { classDetail, exams, isLoading, error } = useClassDetail(classId)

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

  const upcomingExams = exams?.filter((exam: any) => 
    new Date(exam.endTime) > new Date()
  ) || []

  const completedExams = exams?.filter((exam: any) => 
    new Date(exam.endTime) <= new Date()
  ) || []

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
                Guru: {classDetail.teacher.name}
              </p>
              {classDetail.description && (
                <p className="mt-1 text-sm text-gray-600">
                  {classDetail.description}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Upcoming Exams */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Ujian Mendatang
                </CardTitle>
              </CardHeader>
              <CardContent>
                {upcomingExams.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">
                    Tidak ada ujian mendatang
                  </p>
                ) : (
                  <div className="space-y-4">
                    {upcomingExams.map((exam: any) => (
                      <div
                        key={exam.id}
                        className="border border-blue-200 rounded-lg p-4 bg-blue-50"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-semibold text-blue-900">
                            {exam.title}
                          </h3>
                          <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded">
                            Aktif
                          </span>
                        </div>
                        
                        {exam.description && (
                          <p className="text-sm text-blue-700 mb-3">
                            {exam.description}
                          </p>
                        )}
                        
                        <div className="flex justify-between items-center text-sm text-blue-600">
                          <div>
                            <p>Durasi: {exam.duration} menit</p>
                            <p>Berakhir: {new Date(exam.endTime).toLocaleString('id-ID')}</p>
                          </div>
                          
                          <div className="space-x-2">
                            {new Date() >= new Date(exam.startTime) ? (
                              <Link href={`/exam/${exam.id}`}>
                                <Button size="sm">
                                  Mulai Ujian
                                </Button>
                              </Link>
                            ) : (
                              <Button size="sm" disabled>
                                Belum Dimulai
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Completed Exams */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Ujian Selesai
                </CardTitle>
              </CardHeader>
              <CardContent>
                {completedExams.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">
                    Belum ada ujian yang selesai
                  </p>
                ) : (
                  <div className="space-y-4">
                    {completedExams.map((exam: any) => (
                      <div
                        key={exam.id}
                        className="border border-gray-200 rounded-lg p-4 bg-gray-50"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-semibold text-gray-900">
                            {exam.title}
                          </h3>
                          <span className="text-xs bg-gray-600 text-white px-2 py-1 rounded">
                            Selesai
                          </span>
                        </div>
                        
                        <div className="flex justify-between items-center text-sm text-gray-600">
                          <div>
                            <p>Selesai: {new Date(exam.endTime).toLocaleString('id-ID')}</p>
                          </div>
                          
                          <Link href={`/dashboard/student/results/${exam.id}`}>
                            <Button variant="outline" size="sm">
                              Lihat Hasil
                            </Button>
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Class Info */}
            <Card>
              <CardHeader>
                <CardTitle>Info Kelas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Guru</span>
                  <span className="font-semibold">{classDetail.teacher.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Total Siswa</span>
                  <span className="font-semibold">{classDetail._count.students}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Total Ujian</span>
                  <span className="font-semibold">{classDetail._count.exams}</span>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Statistik Anda</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Ujian Selesai</span>
                  <span className="font-semibold">{completedExams.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Ujian Mendatang</span>
                  <span className="font-semibold">{upcomingExams.length}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}