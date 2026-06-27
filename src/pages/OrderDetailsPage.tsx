import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ChevronLeft, Mail, Phone, MapPin } from 'lucide-react'
import { toast } from 'react-toastify'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import StatusBadge from '@/components/common/StatusBadge'
import Empty from '@/components/common/Empty'
import { ROUTES } from '@/constants/routes'
import { OrderStatus } from '@/constants/enums'
import { MOCK_ORDERS } from '@/features/orders/mock'

const ORDER_STATUSES = Object.values(OrderStatus)

export default function OrderDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  // ⚠️ Эндпоинта GET /Order/{id} нет — берём из моков (§22).
  const order = MOCK_ORDERS.find((o) => o.id === id)

  const [status, setStatus] = useState<OrderStatus>(
    order?.orderStatus ?? OrderStatus.Ready,
  )

  if (!order) {
    return (
      <div className="space-y-6">
        <Link
          to={ROUTES.ORDERS}
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="size-4" />
          Orders
        </Link>
        <Empty title="Order not found" description="This order does not exist." />
      </div>
    )
  }

  const handleSaveStatus = () => {
    // Заглушка: PUT /Order/{id}/status появится от бэкенда (§22).
    toast.success(`Order #${order.id} status set to "${status}"`)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 text-sm">
          <Link
            to={ROUTES.ORDERS}
            className="flex items-center gap-1 text-muted-foreground hover:text-foreground"
          >
            <ChevronLeft className="size-4" />
            Orders
          </Link>
          <span className="text-muted-foreground">/</span>
          <span className="font-medium">#{order.id}</span>
        </div>
        <Button variant="outline" onClick={() => navigate(ROUTES.ORDERS)}>
          Back to list
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left: items + summary */}
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold">Items</h2>
              <span className="text-sm text-muted-foreground">{order.date}</span>
            </div>
            <ul className="divide-y divide-border">
              {order.lines.map((line) => (
                <li key={line.id} className="flex items-center gap-3 py-3">
                  <img
                    src={line.image}
                    alt={line.name}
                    loading="lazy"
                    className="size-12 shrink-0 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-medium">{line.name}</p>
                    <p className="text-sm text-muted-foreground">
                      Qty: {line.qty}
                    </p>
                  </div>
                  <span className="font-medium">{line.price}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
              <span className="font-semibold">Total</span>
              <span className="text-lg font-bold">{order.total}</span>
            </div>
          </div>
        </div>

        {/* Right: customer + status */}
        <div className="space-y-6">
          <div className="rounded-xl border border-border bg-card p-5 space-y-3">
            <h2 className="font-semibold">Customer</h2>
            <p className="font-medium">{order.customer}</p>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p className="flex items-center gap-2">
                <Mail className="size-4 shrink-0" />
                {order.email}
              </p>
              <p className="flex items-center gap-2">
                <Phone className="size-4 shrink-0" />
                {order.phone}
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0" />
                {order.address}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">Status</h2>
              <StatusBadge status={order.paymentStatus} />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm text-muted-foreground">Order status</label>
              <Select
                value={status}
                onValueChange={(v) => setStatus(v as OrderStatus)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ORDER_STATUSES.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              className="w-full"
              onClick={handleSaveStatus}
              disabled={status === order.orderStatus}
            >
              Save status
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
