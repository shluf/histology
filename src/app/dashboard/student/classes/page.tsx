'use client'

import { useState } from 'react'
import { useClasses } from '@/hooks/useClass'
import { Button } from '@/components/ui/button'
import { Modal } from '@/components/ui/modal'
import { JoinClassForm } from '@/components/forms/class/JoinClassForm'
import { StudentClassCard } from '@/components/dashboard/student/StudentClassCard'
import { Plus, Loader2 } from 'lucide-react'

export default function StudentClassesPage() {
  const [showJoinModal, setShowJoinModal] = useState(false)
  const [isJoining, setIsJoining] = useState(false)
  
  const { 
    classes, 
    isLoading, 
    error, 
    joinClass 
  } = useClasses()

  const handleJoinClass = async (code: string) => {
    setIsJoining(true)
    try {
      await joinClass(code)
      setShowJoinModal(false)
    } catch (error) {
      console.error('Join class error:', error)
    } finally {
      setIsJoining(false)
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
              <h1 className="text-3xl font-bold text-gray-900">Kelas Saya</h1>
              <p className="mt-1 text-sm text-gray-500">
                Kelas yang sedang Anda ikuti
              </p>
            </div>
            <Button onClick={() => setShowJoinModal(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Bergabung Kelas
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
                Belum Bergabung Kelas
              </h3>
              <p className="text-gray-500 mb-4">
                Minta kode kelas dari guru dan bergabung sekarang
              </p>
              <Button onClick={() => setShowJoinModal(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Bergabung Kelas Pertama
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {classes.map((classData: any) => (
                <StudentClassCard
                    key={classData.class.id}
                    classData={classData.class}
                />
            ))}
          </div>
        )}
      </div>

      <Modal
        isOpen={showJoinModal}
        onClose={() => setShowJoinModal(false)}
        title="Bergabung ke Kelas"
      >
        <JoinClassForm
          onSubmit={handleJoinClass}
          onCancel={() => setShowJoinModal(false)}
          isLoading={isJoining}
        />
      </Modal>
    </div>
  )
}