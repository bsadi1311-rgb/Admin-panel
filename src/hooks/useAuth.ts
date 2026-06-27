import { useAppSelector } from '@/redux/hooks'
import { UserRole } from '@/constants/enums'

/** Удобный доступ к auth-состоянию (ТЗ §3.2). */
export function useAuth() {
  const { user, token, isAuthenticated, status, error } = useAppSelector(
    (state) => state.auth,
  )
  return {
    user,
    token,
    isAuthenticated,
    status,
    error,
    isAdmin: user?.role === UserRole.Admin,
  }
}
