'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Modal } from '@/components/ui/modal'
import { CreateClassForm } from '@/components/forms/class/CreateClassForm'
import { Users, Settings, Trash2, Copy, CheckCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'

interface ClassCardProps {
  classData: {
    id: string
    name: string
    description?: string
    code: string
    _count: {
      students: number
    }
  }
  onUpdate: (id: string, data: any) => Promise<void>
  onDelete: (id: string) => Promise<void>
}

export function ClassCard({ classData, onUpdate, onDelete }: ClassCardProps) {
  const [showEditModal, setShowEditModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const router = useRouter()

  const handleUpdate = async (data: any) => {
    setIsLoading(true)
    try {
      await onUpdate(classData.id, data)
      setShowEditModal(false)
    } catch (error) {
      console.error('Update error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async () => {
    setIsLoading(true)
    try {
      await onDelete(classData.id)
      setShowDeleteModal(false)
    } catch (error) {
      console.error('Delete error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const copyClassCode = async () => {
    try {
      await navigator.clipboard.writeText(classData.code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  return (
    <>
      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-lg">{classData.name}</CardTitle>
              <CardDescription className="mt-1">
                {classData.description || 'Tidak ada deskripsi'}
              </CardDescription>
            </div>
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowEditModal(true)}
              >
                <Settings className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowDeleteModal(true)}
              >
                <Trash2 className="h-4 w-4 text-red-500" />
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent>
          <div className="space-y-4">
            {/* Class Code */}
            <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
              <div>
                <p className="text-sm font-medium text-gray-600">Kode Kelas</p>
                <p className="text-lg font-mono font-bold">{classData.code}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={copyClassCode}
                className="flex items-center gap-2"
              >
                {copied ? (
                  <>
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Tersalin
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Salin
                  </>
                )}
              </Button>
            </div>

            {/* Students Count */}
            <div className="flex items-center gap-2 text-gray-600">
              <Users className="h-4 w-4" />
              <span className="text-sm">
                {classData._count.students} siswa
              </span>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <Button
                onClick={() => router.push(`/dashboard/teacher/classes/${classData.id}`)}
                className="flex-1"
              >
                Lihat Detail
              </Button>
              <Button
                variant="outline"
                onClick={() => router.push(`/dashboard/teacher/classes/${classData.id}/students`)}
              >
                Kelola Siswa
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Edit Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        title="Edit Kelas"
      >
        <CreateClassForm
          initialData={{
            name: classData.name,
            description: classData.description || ''
          }}
          onSubmit={handleUpdate}
          onCancel={() => setShowEditModal(false)}
          isLoading={isLoading}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Hapus Kelas"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Apakah Anda yakin ingin menghapus kelas <strong>{classData.name}</strong>?
          </p>
          <p className="text-sm text-red-600">
            Tindakan ini tidak dapat dibatalkan. Semua data ujian dan hasil akan hilang.
          </p>
          
          <div className="flex gap-2 justify-end">
            <Button
              variant="outline"
              onClick={() => setShowDeleteModal(false)}
              disabled={isLoading}
            >
              Batal
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={isLoading}
            >
              {isLoading ? 'Menghapus...' : 'Hapus'}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  )
}