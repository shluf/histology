import { CreateClassInput } from '@/lib/validators'

const API_BASE = '/api/classes'

export const classService = {
  getClasses: async () => {
    const token = localStorage.getItem('auth-storage')
    const parsedToken = token ? JSON.parse(token) : null
    
    const response = await fetch(API_BASE, {
      headers: {
        'Authorization': `Bearer ${parsedToken?.state?.token}`,
      },
    })
    
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Failed to fetch classes')
    }
    
    return response.json()
  },

  getClassById: async (id: string) => {
    const token = localStorage.getItem('auth-storage')
    const parsedToken = token ? JSON.parse(token) : null
    
    const response = await fetch(`${API_BASE}/${id}`, {
      headers: {
        'Authorization': `Bearer ${parsedToken?.state?.token}`,
      },
    })
    
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Failed to fetch class')
    }
    
    return response.json()
  },

  createClass: async (data: CreateClassInput) => {
    const token = localStorage.getItem('auth-storage')
    const parsedToken = token ? JSON.parse(token) : null
    
    const response = await fetch(API_BASE, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${parsedToken?.state?.token}`,
      },
      body: JSON.stringify(data),
    })
    
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Failed to create class')
    }
    
    return response.json()
  },

  // Update class
  updateClass: async (id: string, data: CreateClassInput) => {
    const token = localStorage.getItem('auth-storage')
    const parsedToken = token ? JSON.parse(token) : null
    
    const response = await fetch(`${API_BASE}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${parsedToken?.state?.token}`,
      },
      body: JSON.stringify(data),
    })
    
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Failed to update class')
    }
    
    return response.json()
  },

  // Delete class
  deleteClass: async (id: string) => {
    const token = localStorage.getItem('auth-storage')
    const parsedToken = token ? JSON.parse(token) : null
    
    const response = await fetch(`${API_BASE}/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${parsedToken?.state?.token}`,
      },
    })
    
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Failed to delete class')
    }
    
    return response.json()
  },

  // Join class
  joinClass: async (code: string) => {
    const token = localStorage.getItem('auth-storage')
    const parsedToken = token ? JSON.parse(token) : null
    
    const response = await fetch(`${API_BASE}/join`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${parsedToken?.state?.token}`,
      },
      body: JSON.stringify({ code }),
    })
    
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Failed to join class')
    }
    
    return response.json()
  },

  // Get class students
  getClassStudents: async (classId: string) => {
    const token = localStorage.getItem('auth-storage')
    const parsedToken = token ? JSON.parse(token) : null
    
    const response = await fetch(`${API_BASE}/${classId}/students`, {
      headers: {
        'Authorization': `Bearer ${parsedToken?.state?.token}`,
      },
    })
    
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Failed to fetch students')
    }
    
    return response.json()
  },

  // Remove student from class
  removeStudent: async (classId: string, studentId: string) => {
    const token = localStorage.getItem('auth-storage')
    const parsedToken = token ? JSON.parse(token) : null
    
    const response = await fetch(`${API_BASE}/${classId}/students?studentId=${studentId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${parsedToken?.state?.token}`,
      },
    })
    
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Failed to remove student')
    }
    
    return response.json()
  },
}