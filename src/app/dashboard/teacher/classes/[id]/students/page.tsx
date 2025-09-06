'use client'

import { useParams, useRouter } from 'next/navigation'
import { useState } from 'react'
import { useClassDetail } from '@/hooks/useClass'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Modal } from '@/components/ui/modal'
import { ArrowLeft, UserMinus, Mail, Calendar, Trash2 } from 'lucide-react'

export default function ClassStudentsPage() {
  const params = useParams()
  const router = useRouter()
  const classId = params.id as string
  const [showRemoveModal, setShowRemoveModal] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState<any>(null)
  const [isRemoving, setIsRemoving] = useState(false)
  
  const { classDetail, students, isLoading, error, refetch } = useClassDetail(classId)

  const handleRemoveStudent = async () => {
    if (!selectedStudent) return

    setIsRemoving(true)
    try {
      const response = await fetch(`/api/classes/${classId}/students/${selectedStudent.studentId}`, {
        method: 'DELETE',
        credentials: 'include'
      })

      if (!response.ok) {
        throw new Error('Failed to remove student')
      }

      await refetch()
      setShowRemoveModal(false)
      setSelectedStudent(null)
    } catch (error) {
      console.error('Remove student error:', error)
    } finally {
      setIsRemoving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Memuat data siswa...</p>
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
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Kelola Siswa
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Kelas: {classDetail.name} ({students.length} siswa)
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {students.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Belum Ada Siswa
              </h3>
              <p className="text-gray-500">
                Bagikan kode kelas <strong>{classDetail.code}</strong> kepada siswa untuk bergabung
              </p>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Daftar Siswa ({students.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-2">Nama</th>
                      <th className="text-left py-3 px-2">Email</th>
                      <th className="text-left py-3 px-2">Bergabung</th>
                      <th className="text-right py-3 px-2">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((enrollment: any) => (
                      <tr key={enrollment.id} className="border-b hover:bg-gray-50">
                        <td className="py-4 px-2">
                          <div className="font-medium">
                            {enrollment.student.name}
                          </div>
                        </td>
                        <td className="py-4 px-2 text-gray-600">
                          <div className="flex items-center gap-2">
                            <Mail className="h-4 w-4" />
                            {enrollment.student.email}
                          </div>
                        </td>
                        <td className="py-4 px-2 text-gray-600">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            {new Date(enrollment.joinedAt).toLocaleDateString('id-ID')}
                          </div>
                        </td>
                        <td className="py-4 px-2 text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setSelectedStudent(enrollment)
                              setShowRemoveModal(true)
                            }}
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <UserMinus className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Remove Student Modal */}
      <Modal
        isOpen={showRemoveModal}
        onClose={() => setShowRemoveModal(false)}
        title="Hapus Siswa"
      >
        {selectedStudent && (
          <div className="space-y-4">
            <p className="text-gray-600">
              Apakah Anda yakin ingin mengeluarkan{' '}
              <strong>{selectedStudent.student.name}</strong> dari kelas ini?
            </p>
            <p className="text-sm text-red-600">
              Siswa akan kehilangan akses ke semua materi dan ujian di kelas ini.
            </p>
            
            <div className="flex gap-2 justify-end">
              <Button
                variant="outline"
                onClick={() => setShowRemoveModal(false)}
                disabled={isRemoving}
              >
                Batal
              </Button>
              <Button
                variant="destructive"
                onClick={handleRemoveStudent}
                disabled={isRemoving}
              >
                {isRemoving ? 'Menghapus...' : 'Hapus Siswa'}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}