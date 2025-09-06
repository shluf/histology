import { create } from "zustand"
import { persist } from "zustand/middleware"
import { signIn, signOut, useSession } from "next-auth/react"

export interface User {
  id: string
  email: string
  name: string
  role: "TEACHER" | "STUDENT"
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  setUser: (user: User | null) => void
  setAuthenticated: (isAuthenticated: boolean) => void
  setLoading: (isLoading: boolean) => void
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  register: (name: string, email: string, password: string, role: string) => Promise<{ success: boolean; error?: string }>
  logout: () => Promise<void>
  syncWithSession: (session: any) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      setUser: (user) => set({ user }),
      setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
      setLoading: (isLoading) => set({ isLoading }),
      
      login: async (email: string, password: string) => {
        set({ isLoading: true })
        try {
          const result = await signIn("credentials", {
            email,
            password,
            redirect: false,
          })
          
          if (result?.error) {
            set({ isLoading: false })
            return { success: false, error: result.error }
          }
          
          set({ isLoading: false })
          return { success: true }
        } catch (error) {
          set({ isLoading: false })
          return { success: false, error: "Terjadi kesalahan saat login" }
        }
      },
      
      register: async (name: string, email: string, password: string, role: string) => {
        set({ isLoading: true })
        try {
          const response = await fetch("/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password, role }),
          })
          
          const result = await response.json()
          
          if (!response.ok) {
            set({ isLoading: false })
            return { success: false, error: result.error }
          }
          
          // After successful registration, automatically login
          const loginResult = await get().login(email, password)
          set({ isLoading: false })
          return loginResult
        } catch (error) {
          set({ isLoading: false })
          return { success: false, error: "Terjadi kesalahan saat registrasi" }
        }
      },
      
      logout: async () => {
        set({ isLoading: true })
        try {
          await signOut({ redirect: false })
          set({ user: null, isAuthenticated: false, isLoading: false })
        } catch (error) {
          set({ isLoading: false })
          console.error("Logout error:", error)
        }
      },
      
      syncWithSession: (session: any) => {
        if (session?.user) {
          set({
            user: {
              id: session.user.id,
              email: session.user.email,
              name: session.user.name,
              role: session.user.role,
            },
            isAuthenticated: true,
          })
        } else {
          set({ user: null, isAuthenticated: false })
        }
      },
    }),
    {
      name: "auth-storage",
    }
  )
)