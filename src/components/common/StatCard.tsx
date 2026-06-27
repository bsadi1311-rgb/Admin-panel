import { type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StatCardProps {
  title: string
  value: string
  icon: LucideIcon
  /** Цвет фона иконки (Tailwind-класс, по Figma). */
  iconClassName?: string
}

/** Карточка статистики на дашборде (ТЗ §7.4, §8). */
export default function StatCard({
  title,
  value,
  icon: Icon,
  iconClassName,
}: StatCardProps) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-5">
      <div
        className={cn(
          'flex size-12 shrink-0 items-center justify-center rounded-lg',
          iconClassName ?? 'bg-muted',
        )}
      >
        <Icon className="size-6" />
      </div>
      <div>
        <p className="text-sm text-muted-foreground">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  )
}
