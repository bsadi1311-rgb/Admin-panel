import { useEffect, type ReactNode } from 'react'
import { useAppSelector } from '@/redux/hooks'

/**
 * Синхронизирует тему из Redux с классом на <html> (ТЗ §12).
 * Полный ThemeSwitcher в Header — Этап 4/16.
 */
export default function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useAppSelector((state) => state.theme.theme)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return <>{children}</>
}
