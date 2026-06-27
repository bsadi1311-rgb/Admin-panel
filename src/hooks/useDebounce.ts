import { useEffect, useState } from 'react'

/** Возвращает значение с задержкой (ТЗ §14 — дебаунс поиска 300ms). */
export function useDebounce<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(id)
  }, [value, delay])

  return debounced
}
