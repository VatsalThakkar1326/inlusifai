import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface User {
  id: string
  email: string
  name: string
  role: 'admin' | 'user'
  avatar?: string
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  setLoading: (loading: boolean) => void
}

// Demo credentials
const DEMO_USERS: Record<string, User> = {
  'demo@inclusif.com': {
    id: '1',
    email: 'demo@inclusif.com',
    name: 'Demo User',
    role: 'user',
  },
  'admin@inclusif.com': {
    id: '2',
    email: 'admin@inclusif.com',
    name: 'Admin User',
    role: 'admin',
  },
  'user@inclusif.com': {
    id: '3',
    email: 'user@inclusif.com',
    name: 'Standard User',
    role: 'user',
  },
}

const DEMO_PASSWORDS = {
  'demo@inclusif.com': 'demo123',
  'admin@inclusif.com': 'admin123',
  'user@inclusif.com': 'user123',
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string): Promise<boolean> => {
        set({ isLoading: true })
        
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        const user = DEMO_USERS[email]
        const validPassword = DEMO_PASSWORDS[email as keyof typeof DEMO_PASSWORDS]
        
        if (user && password === validPassword) {
          set({ user, isAuthenticated: true, isLoading: false })
          return true
        } else {
          set({ isLoading: false })
          return false
        }
      },

      logout: () => {
        set({ user: null, isAuthenticated: false, isLoading: false })
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading })
      },
    }),
    {
      name: 'inclusif-auth-store',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)