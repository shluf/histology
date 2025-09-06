'use client'

import { useEffect } from 'react'
import { useAuthStore } from '@/store/authStore'
import { useRouter } from 'next/navigation'

export default function Dashboard() {
  const { user, isAuthenticated, isLoading } = useAuthStore()
  const router = useRouter()

  useEffect(() => {
    if (isLoading) return

    if (!isAuthenticated || !user) {
      router.push('/login')
      return
    }

    if (user.role === 'TEACHER') {
      router.push('/dashboard/teacher')
    } else if (user.role === 'STUDENT') {
      router.push('/dashboard/student')
    } else {
      console.error('Unknown user role:', user.role)
      router.push('/login')
    }
  }, [user, isAuthenticated, isLoading, router])

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Memuat dashboard...</p>
      </div>
    </div>
  )
}