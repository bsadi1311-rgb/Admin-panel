import { type LucideIcon, Inbox } from 'lucide-react'
import { type ReactNode } from 'react'

interface EmptyProps {
  icon?: LucideIcon
  title: string
  description?: string
  /** Кнопка действия (например «+ Add product»). */
  action?: ReactNode
}

/** Пустое состояние для таблиц/списков (ТЗ §15). */
export default function Empty({
  icon: Icon = Inbox,
  title,
  description,
  action,
}: EmptyProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <Icon className="size-7" />
      </div>
      <h3 className="text-lg font-semibold">{title}</h3>
      {description && (
        <p className="max-w-sm text-sm text-muted-foreground">{description}</p>
      )}
      {action && <div className="mt-2">{action}</div>}
    </div>
  )
}
