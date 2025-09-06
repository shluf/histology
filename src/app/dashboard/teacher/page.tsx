'use client'

import { useEffect, useState } from 'react'
import { useAuthStore } from '@/store/authStore'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'

export default function TeacherDashboard() {
  const { user, logout } = useAuthStore()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  
  const handleLogout = async () => {
    setIsLoading(true)
    
    try {
      await fetch('/api/auth/logout', { method: 'POST' })
      logout()
      router.push('/login')
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      setIsLoading(false)
    }
  }
  
  if (!user) {
    return <div>Loading...</div>
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard Guru</h1>
              <p className="mt-1 text-sm text-gray-500">Selamat datang, {user.name}</p>
            </div>
            <Button onClick={handleLogout} variant="outline" disabled={isLoading}>
              {isLoading ? 'Logging out...' : 'Logout'}
            </Button>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="border-4 border-dashed border-gray-200 rounded-lg h-96 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-gray-700 mb-4">
                Dashboard Guru
              </h2>
              <p className="text-gray-500 mb-8">
                Kelola kelas, buat soal, dan lihat hasil ujian siswa
              </p>
              
              {/* Quick Actions */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl">
                <Button 
                  onClick={() => router.push('/dashboard/teacher/classes')}
                  className="h-20"
                >
                  <div className="text-center">
                    <div className="text-lg font-semibold">Kelola Kelas</div>
                    <div className="text-sm opacity-80">Buat & kelola kelas</div>
                  </div>
                </Button>
                
                <Button 
                  onClick={() => router.push('/dashboard/teacher/exams')}
                  className="h-20"
                  variant="outline"
                >
                  <div className="text-center">
                    <div className="text-lg font-semibold">Buat Soal</div>
                    <div className="text-sm opacity-80">Generate soal AI</div>
                  </div>
                </Button>
                
                <Button 
                  onClick={() => router.push('/dashboard/teacher/results')}
                  className="h-20"
                  variant="outline"
                >
                  <div className="text-center">
                    <div className="text-lg font-semibold">Lihat Hasil</div>
                    <div className="text-sm opacity-80">Rekap nilai siswa</div>
                  </div>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}