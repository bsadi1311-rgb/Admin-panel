import { useEffect } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAuth } from '@/hooks/useAuth'
import { useAppDispatch } from '@/redux/hooks'
import { logout } from '@/redux/slices/authSlice'
import { isTokenValid } from '@/utils/jwt'
import { ROUTES } from '@/constants/routes'
import { ENV } from '@/config/env'

/**
 * Доступ к панели: валидный токен (exp) + (опционально) роль Admin (ТЗ §5.3, §10.2).
 * Проверка Admin включается флагом VITE_REQUIRE_ADMIN — живой API выдаёт роль "User"
 * при саморегистрации, поэтому по умолчанию пускаем любого аутентифицированного.
 * Иначе — редирект на /login (с toast «Недостаточно прав» при чужой роли).
 */
export default function ProtectedRoute() {
  const { isAuthenticated, isAdmin, token } = useAuth()
  const dispatch = useAppDispatch()

  const tokenValid = token !== null && isTokenValid(token)
  const authed = isAuthenticated && tokenValid
  const roleOk = !ENV.REQUIRE_ADMIN || isAdmin

  useEffect(() => {
    // Токен протух за время сессии — чистим состояние.
    if (isAuthenticated && !tokenValid) {
      dispatch(logout())
    }
    // Требуется Admin, но роль другая — предупреждаем (ТЗ §4.4).
    if (authed && !roleOk) {
      toast.error('Недостаточно прав')
    }
  }, [authed, roleOk, isAuthenticated, tokenValid, dispatch])

  if (!authed || !roleOk) {
    return <Navigate to={ROUTES.LOGIN} replace />
  }

  return <Outlet />
}
