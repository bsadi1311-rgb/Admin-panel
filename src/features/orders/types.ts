import type { OrderStatus, PaymentStatus } from '@/constants/enums'

export interface OrderLine {
  id: number
  name: string
  image: string
  qty: number
  price: string
}

export interface Order {
  /** Чистый id для URL (без #). Отображается как `#{id}`. */
  id: string
  date: string
  customer: string
  email: string
  phone: string
  address: string
  paymentStatus: PaymentStatus
  orderStatus: OrderStatus
  total: string
  lines: OrderLine[]
}
