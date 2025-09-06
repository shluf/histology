'use client'

import { useState } from 'react'
import { useClasses } from '@/hooks/useClass'
import { Button } from '@/components/ui/button'
import { Modal } from '@/components/ui/modal'
import { CreateClassForm } from '@/components/forms/class/CreateClassForm'
import { ClassCard } from '@/components/dashboard/teacher/ClassCard'
import { Plus, Loader2 } from 'lucide-react'

export default function TeacherClassesPage() {
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [isCreating, setIsCreating] = useState(false)
  
  const { 
    classes, 
    isLoading, 
    error, 
    createClass, 
    updateClass, 
    deleteClass 
  } = useClasses()

  const handleCreateClass = async (data: any) => {
    setIsCreating(true)
    try {
      await createClass(data)
      setShowCreateModal(false)
    } catch (error) {
      console.error('Create class error:', error)
    } finally {
      setIsCreating(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex items-center gap-2">
          <Loader2 className="h-6 w-6 animate-spin" />
          <span>Memuat kelas...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Kelola Kelas</h1>
              <p className="mt-1 text-sm text-gray-500">
                Buat dan kelola kelas untuk siswa Anda
              </p>
            </div>
            <Button onClick={() => setShowCreateModal(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Buat Kelas Baru
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        {classes.length === 0 ? (
          <div className="text-center py-12">
            <div className="bg-white rounded-lg shadow p-8">
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Belum Ada Kelas
              </h3>
              <p className="text-gray-500 mb-4">
                Mulai dengan membuat kelas pertama Anda
              </p>
              <Button onClick={() => setShowCreateModal(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Buat Kelas Pertama
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {classes.map((classData: any) => (
              <ClassCard
                key={classData.id}
                classData={classData}
                onUpdate={updateClass}
                onDelete={deleteClass}
              />
            ))}
          </div>
        )}
      </div>

      {/* Create Class Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Buat Kelas Baru"
      >
        <CreateClassForm
          onSubmit={handleCreateClass}
          onCancel={() => setShowCreateModal(false)}
          isLoading={isCreating}
        />
      </Modal>
    </div>
  )
}