'use client'

import { useAuthStore } from '@/store/authStore'
import { useState, useEffect } from 'react'

export function useClasses() {
  const [classes, setClasses] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { user } = useAuthStore()

  const fetchClasses = async () => {
    try {
      setIsLoading(true)
      const response = await fetch('/api/classes', {
        credentials: 'include'
      })
      
      if (!response.ok) {
        throw new Error('Failed to fetch classes')
      }
      
      const data = await response.json()
      setClasses(data.classes || [])
      setError(null)
    } catch (error) {
      console.error('Fetch classes error:', error)
      setError('Gagal memuat kelas')
    } finally {
      setIsLoading(false)
    }
  }

  const createClass = async (classData: { name: string; description: string }) => {
    try {
      const response = await fetch('/api/classes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(classData)
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to create class')
      }

      const newClass = await response.json()
      setClasses(prev => [newClass.class, ...prev])
      return newClass.class
    } catch (error) {
      console.error('Create class error:', error)
      throw error
    }
  }

  const updateClass = async (classId: string, data: { name: string; description: string }) => {
    try {
      const response = await fetch(`/api/classes/${classId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(data)
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to update class')
      }

      const updatedClass = await response.json()
      setClasses(prev => 
        prev.map(cls => cls.id === classId ? updatedClass.class : cls)
      )
      return updatedClass.class
    } catch (error) {
      console.error('Update class error:', error)
      throw error
    }
  }

  const deleteClass = async (classId: string) => {
    try {
      const response = await fetch(`/api/classes/${classId}`, {
        method: 'DELETE',
        credentials: 'include'
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to delete class')
      }

      setClasses(prev => prev.filter(cls => cls.id !== classId))
    } catch (error) {
      console.error('Delete class error:', error)
      throw error
    }
  }

  const joinClass = async (code: string) => {
    try {
      const response = await fetch('/api/classes/join', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({ code })
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to join class')
      }

      const result = await response.json()
      // Refresh classes list after joining
      fetchClasses()
      return result
    } catch (error) {
      console.error('Join class error:', error)
      throw error
    }
  }

  useEffect(() => {
    if (user) {
      fetchClasses()
    }
  }, [user])

  return {
    classes,
    isLoading,
    error,
    createClass,
    updateClass,
    deleteClass,
    joinClass,
    refetch: fetchClasses
  }
}

export function useClassDetail(classId: string) {
  const [classDetail, setClassDetail] = useState<any>(null)
  const [students, setStudents] = useState<any[]>([])
  const [exams, setExams] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchClassDetail = async () => {
    try {
      setIsLoading(true)
      const response = await fetch(`/api/classes/${classId}`, {
        credentials: 'include'
      })
      
      if (!response.ok) {
        throw new Error('Failed to fetch class detail')
      }
      
      const data = await response.json()
      setClassDetail(data.class)
      setStudents(data.students || [])
      setExams(data.exams || [])
      setError(null)
    } catch (error) {
      console.error('Fetch class detail error:', error)
      setError('Gagal memuat detail kelas')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (classId) {
      fetchClassDetail()
    }
  }, [classId])

  return {
    classDetail,
    students,
    exams,
    isLoading,
    error,
    refetch: fetchClassDetail
  }
}