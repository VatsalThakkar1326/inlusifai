import { Navigate } from 'react-router-dom'
import { useAuthStore } from '@/store/auth-store'

interface AuthRedirectProps {
  children: React.ReactNode
}

export function AuthRedirect({ children }: AuthRedirectProps) {
  const { isAuthenticated } = useAuthStore()

  if (isAuthenticated) {
    // Redirect authenticated users to dashboard
    return <Navigate to="/dashboard" replace />
  }

  return <>{children}</>
}