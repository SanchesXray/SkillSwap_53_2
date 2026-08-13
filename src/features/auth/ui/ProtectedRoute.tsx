import type { ReactNode } from 'react'
import { Navigate, Outlet, useLocation, type Location } from 'react-router-dom'
import { getAuthUser } from '@/features/auth/model/authUtils'
import { ROUTES } from '@/shared/lib/constants'

type TProtectedRouteProps = {
  onlyUnAuth?: boolean
  children?: ReactNode
}

export function getRedirectFrom(location: Location): Location | null {
  return (location.state as { from?: Location } | null)?.from ?? null
}

export function ProtectedRoute({ onlyUnAuth = false, children }: TProtectedRouteProps) {
  const location = useLocation()
  const isAuth = Boolean(getAuthUser())

  if (!onlyUnAuth && !isAuth) {
    return <Navigate to={ROUTES.LOGIN} replace state={{ from: location }} />
  }

  if (onlyUnAuth && isAuth) {
    return <Navigate to={getRedirectFrom(location) ?? ROUTES.HOME} replace />
  }

  return <>{children ?? <Outlet />}</>
}
