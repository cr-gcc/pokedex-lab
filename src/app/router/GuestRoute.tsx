import { Navigate, Outlet } from 'react-router'

import { useAppSelector } from '@/app/store/hooks'
import { selectIsAuthenticated } from '@/domains/auth/feautures/session/authSelectors'

/** Solo accesible si NO está autenticado. Si ya hay sesión, redirige al home. */
export function GuestRoute() {
    const isAuthenticated = useAppSelector(selectIsAuthenticated)
    return isAuthenticated ? <Navigate to="/" replace /> : <Outlet />
}
