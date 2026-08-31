import { Navigate, Outlet } from 'react-router'

import { useAppSelector } from '@/app/store/hooks'
import { selectIsAuthenticated } from '@/domains/auth/features/session/authSelectors'

export function ProtectedRoute() {
    const isAuthenticated = useAppSelector(selectIsAuthenticated)
    return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />
}