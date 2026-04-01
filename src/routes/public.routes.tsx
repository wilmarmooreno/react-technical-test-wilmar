import type { RouteObject } from 'react-router-dom'
import { Navigate } from 'react-router-dom'

import AuthLayout from '@/components/layouts/auth-layout'
import LoginPage from '@/pages/auth/login-page'
import NotFoundPage from '@/pages/not-found-page'
import useAuthStore from '@/store/auth.store'

const isAuthenticated = useAuthStore.getState().isAuthenticated

const publicRoutes: RouteObject[] = [
  {
    path: '/auth',
    element: <AuthLayout />,
    children: [
      { index: true, element: isAuthenticated ? <Navigate to="/dashboard" /> : <LoginPage /> },
      { path: 'reset-password', element: <NotFoundPage /> },
    ],
  },
]

export default publicRoutes
