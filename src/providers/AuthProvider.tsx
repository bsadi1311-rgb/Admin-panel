import { useEffect, type ReactNode } from 'react'
import { useAppDispatch } from '@/redux/hooks'
import { logout } from '@/redux/slices/authSlice'
import { STORAGE_KEYS } from '@/constants/storage'

/**
 * Начальная авторизация из localStorage выполняется синхронно в authSlice
 * (bootstrapAuth). Здесь — синхронизация выхода между вкладками: если токен
 * удалён в другой вкладке, разлогиниваемся и тут (ТЗ §10.1, §10.3).
 */
export default function AuthProvider({ children }: { children: ReactNode }) {
  const dispatch = useAppDispatch()

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEYS.TOKEN && e.newValue === null) {
        dispatch(logout())
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [dispatch])

  return <>{children}</>
}
