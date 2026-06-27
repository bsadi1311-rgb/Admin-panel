import type { PaymentStatus } from '@/constants/enums'

/** Типы данных дашборда (ТЗ §7.4). Источник — моки до появления /Dashboard/* (§22). */

export interface DashboardStats {
  sales: string
  cost: string
  profit: string
}

export interface SalesPoint {
  month: string
  orders: number
  revenue: number
}

export interface TopSellingProduct {
  id: number
  name: string
  category: string
  image: string
  sales: number
}

export interface RecentTransaction {
  id: string
  name: string
  date: string
  amount: string
  status: PaymentStatus
}

export interface TopUnitProduct {
  id: number
  name: string
  image: string
  price: string
  units: number
}
