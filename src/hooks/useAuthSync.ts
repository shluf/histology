import { useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useAuthStore } from '@/store/authStore'

export function useAuthSync() {
  const { data: session, status } = useSession()
  const { syncWithSession } = useAuthStore()

  useEffect(() => {
    if (status === 'loading') return
    
    syncWithSession(session)
  }, [session, status, syncWithSession])

  return { session, status }
}
