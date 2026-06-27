import { PaymentStatus } from '@/constants/enums'
import type {
  DashboardStats,
  SalesPoint,
  TopSellingProduct,
  RecentTransaction,
  TopUnitProduct,
} from './types'

/**
 * Моковые данные дашборда (ТЗ §7.4).
 * ⚠️ Заменить на ответы /Dashboard/* когда появятся в Swagger (§22 п.3).
 */

export const MOCK_STATS: DashboardStats = {
  sales: '$152k',
  cost: '$99.7k',
  profit: '$32.1k',
}

export const MOCK_SALES_REVENUE: SalesPoint[] = [
  { month: 'Jan', orders: 420, revenue: 12000 },
  { month: 'Feb', orders: 380, revenue: 10500 },
  { month: 'Mar', orders: 510, revenue: 15200 },
  { month: 'Apr', orders: 470, revenue: 13800 },
  { month: 'May', orders: 864, revenue: 24300 },
  { month: 'Jun', orders: 610, revenue: 18100 },
  { month: 'Jul', orders: 700, revenue: 20500 },
  { month: 'Aug', orders: 540, revenue: 16000 },
  { month: 'Sep', orders: 620, revenue: 18700 },
  { month: 'Oct', orders: 730, revenue: 21900 },
  { month: 'Nov', orders: 810, revenue: 23400 },
  { month: 'Dec', orders: 900, revenue: 26800 },
]

const placeholderImg = (seed: string) =>
  `https://placehold.co/80x80?text=${seed}`

export const MOCK_TOP_SELLING: TopSellingProduct[] = [
  {
    id: 1,
    name: 'iPhone 15 Pro',
    category: 'Phones',
    image: placeholderImg('1'),
    sales: 1240,
  },
  {
    id: 2,
    name: 'MacBook Air M3',
    category: 'Laptops',
    image: placeholderImg('2'),
    sales: 980,
  },
  {
    id: 3,
    name: 'AirPods Pro',
    category: 'Audio',
    image: placeholderImg('3'),
    sales: 870,
  },
  {
    id: 4,
    name: 'iPad Air',
    category: 'Tablets',
    image: placeholderImg('4'),
    sales: 650,
  },
  {
    id: 5,
    name: 'Apple Watch 9',
    category: 'Wearables',
    image: placeholderImg('5'),
    sales: 540,
  },
]

export const MOCK_TRANSACTIONS: RecentTransaction[] = [
  {
    id: '#12512B',
    name: 'John Carter',
    date: 'May 5, 4:20 PM',
    amount: '$1,299',
    status: PaymentStatus.Paid,
  },
  {
    id: '#12513C',
    name: 'Sophie Moore',
    date: 'May 5, 2:14 PM',
    amount: '$799',
    status: PaymentStatus.Pending,
  },
  {
    id: '#12514D',
    name: 'Matt Cannon',
    date: 'May 4, 6:30 PM',
    amount: '$249',
    status: PaymentStatus.Paid,
  },
  {
    id: '#12515E',
    name: 'Graham Hills',
    date: 'May 4, 11:02 AM',
    amount: '$2,499',
    status: PaymentStatus.Pending,
  },
  {
    id: '#12516F',
    name: 'Sandy Houston',
    date: 'May 3, 9:45 AM',
    amount: '$599',
    status: PaymentStatus.Paid,
  },
]

export const MOCK_TOP_UNITS: TopUnitProduct[] = [
  {
    id: 1,
    name: 'iPhone 15 Pro',
    image: placeholderImg('1'),
    price: '$1,299',
    units: 1240,
  },
  {
    id: 2,
    name: 'MacBook Air M3',
    image: placeholderImg('2'),
    price: '$1,099',
    units: 980,
  },
  {
    id: 3,
    name: 'AirPods Pro',
    image: placeholderImg('3'),
    price: '$249',
    units: 870,
  },
  {
    id: 4,
    name: 'iPad Air',
    image: placeholderImg('4'),
    price: '$599',
    units: 650,
  },
]
