import { cn } from '@/lib/utils'

interface SpinnerProps {
  className?: string
  size?: number
}

/** Инлайн-спиннер для действий/кнопок (ТЗ §15). */
export default function Spinner({ className, size = 16 }: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={cn(
        'inline-block animate-spin rounded-full border-2 border-current border-t-transparent',
        className,
      )}
    />
  )
}
