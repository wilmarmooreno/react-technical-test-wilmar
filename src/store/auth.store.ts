import { create } from 'zustand'

import type { AuthUser } from '@/types/auth.type'

type AuthState = {
  user: AuthUser | null
  accessToken: string | null
  isAuthenticated: boolean
  setUser: (user: AuthUser) => void
  login: (token: string, user: AuthUser | null) => void
  logout: () => void
}

const useAuthStore = create<AuthState>((set) => ({
  // Aqui pongo el estado inicial con los datos del usuario y el token
  user: null,
  accessToken: localStorage.getItem('access_token') || null,
  isAuthenticated: !!localStorage.getItem('access_token'),

  setUser: (user) => set({ user }),

  // Aqui guarde el token en el localStorage y actualice el estado al hacer el login
  login: (token, user) => {
    localStorage.setItem('access_token', token)
    set({ accessToken: token, user, isAuthenticated: true })
  },
  // Aqui borre el token y reinicie el estado al hacer el logout
  logout: () => {
    localStorage.removeItem('access_token')
    set({ accessToken: null, user: null, isAuthenticated: false })
  },
}))

export default useAuthStore
