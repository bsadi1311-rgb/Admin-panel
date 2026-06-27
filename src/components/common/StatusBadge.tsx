import { cn } from '@/lib/utils'
import { OrderStatus, PaymentStatus } from '@/constants/enums'

type Status = OrderStatus | PaymentStatus | string

/** Цвета бейджей статусов (ТЗ §7). Через токены --status-*. */
const STATUS_STYLES: Record<string, string> = {
  [PaymentStatus.Paid]: 'bg-status-paid/10 text-status-paid',
  [PaymentStatus.Pending]: 'bg-status-pending/10 text-status-pending',
  [OrderStatus.Ready]: 'bg-status-ready/10 text-status-ready',
  [OrderStatus.Shipped]: 'bg-status-shipped/10 text-status-shipped',
  [OrderStatus.Received]: 'bg-status-received/10 text-status-received',
}

interface StatusBadgeProps {
  status: Status
  className?: string
}

/** Цветной бейдж статуса заказа/оплаты (ТЗ §8 StatusBadge). */
export default function StatusBadge({ status, className }: StatusBadgeProps) {
  const style = STATUS_STYLES[status] ?? 'bg-muted text-muted-foreground'
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        style,
        className,
      )}
    >
      {status}
    </span>
  )
}
