import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  LayoutGrid,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { ROUTES } from './routes'

export interface NavItem {
  /** Ключ i18n (nav.*) — переводится в SidebarNav через t(). */
  labelKey: string
  to: string
  icon: LucideIcon
  /** Совпадение для подсветки активного пункта (если путь вложенный). */
  match?: string
}

/** Пункты бокового меню (ТЗ §6.2). Подписи — через i18n (nav.*). */
export const NAV_ITEMS: NavItem[] = [
  { labelKey: 'nav.dashboard', to: ROUTES.DASHBOARD, icon: LayoutDashboard },
  { labelKey: 'nav.orders', to: ROUTES.ORDERS, icon: ShoppingCart, match: '/orders' },
  {
    labelKey: 'nav.products',
    to: ROUTES.PRODUCTS,
    icon: Package,
    match: '/products',
  },
  {
    labelKey: 'nav.other',
    to: ROUTES.CATEGORIES,
    icon: LayoutGrid,
    match: '/other',
  },
  { labelKey: 'nav.users', to: ROUTES.USERS, icon: Users, match: '/users' },
]
