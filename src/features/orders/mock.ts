import { OrderStatus, PaymentStatus } from '@/constants/enums'
import type { Order } from './types'

/**
 * Моковые заказы (ТЗ §7.5).
 * ⚠️ Эндпоинты /Order/* в Swagger отсутствуют (§22). Заменить на реальный API,
 * когда бэкенд их предоставит: GET (list), GET by id, POST, PUT (status), DELETE.
 */

const img = (seed: string) => `https://placehold.co/64x64?text=${seed}`

export const MOCK_ORDERS: Order[] = [
  {
    id: '12512B',
    date: 'May 5, 4:20 PM',
    customer: 'John Carter',
    email: 'john.carter@example.com',
    phone: '+992 90 111 2233',
    address: 'Rudaki Ave 21, Dushanbe',
    paymentStatus: PaymentStatus.Paid,
    orderStatus: OrderStatus.Ready,
    total: '$1,299',
    lines: [
      { id: 1, name: 'iPhone 15 Pro', image: img('1'), qty: 1, price: '$1,299' },
    ],
  },
  {
    id: '12513C',
    date: 'May 5, 2:14 PM',
    customer: 'Sophie Moore',
    email: 'sophie.moore@example.com',
    phone: '+992 90 222 3344',
    address: 'Ismoili Somoni 14, Dushanbe',
    paymentStatus: PaymentStatus.Pending,
    orderStatus: OrderStatus.Shipped,
    total: '$799',
    lines: [
      { id: 1, name: 'iPad Air', image: img('2'), qty: 1, price: '$599' },
      { id: 2, name: 'Apple Pencil', image: img('3'), qty: 1, price: '$200' },
    ],
  },
  {
    id: '12514D',
    date: 'May 4, 6:30 PM',
    customer: 'Matt Cannon',
    email: 'matt.cannon@example.com',
    phone: '+992 90 333 4455',
    address: 'Firdavsi 7, Dushanbe',
    paymentStatus: PaymentStatus.Paid,
    orderStatus: OrderStatus.Received,
    total: '$249',
    lines: [
      { id: 1, name: 'AirPods Pro', image: img('4'), qty: 1, price: '$249' },
    ],
  },
  {
    id: '12515E',
    date: 'May 4, 11:02 AM',
    customer: 'Graham Hills',
    email: 'graham.hills@example.com',
    phone: '+992 90 444 5566',
    address: 'Bekhzod 3, Dushanbe',
    paymentStatus: PaymentStatus.Pending,
    orderStatus: OrderStatus.Ready,
    total: '$2,499',
    lines: [
      { id: 1, name: 'MacBook Pro 14"', image: img('5'), qty: 1, price: '$2,499' },
    ],
  },
  {
    id: '12516F',
    date: 'May 3, 9:45 AM',
    customer: 'Sandy Houston',
    email: 'sandy.houston@example.com',
    phone: '+992 90 555 6677',
    address: 'Shotemur 19, Dushanbe',
    paymentStatus: PaymentStatus.Paid,
    orderStatus: OrderStatus.Shipped,
    total: '$599',
    lines: [
      { id: 1, name: 'Apple Watch Series 9', image: img('6'), qty: 1, price: '$599' },
    ],
  },
  {
    id: '12517G',
    date: 'May 3, 8:10 AM',
    customer: 'Linda Park',
    email: 'linda.park@example.com',
    phone: '+992 90 666 7788',
    address: 'Nisor Muhammad 5, Dushanbe',
    paymentStatus: PaymentStatus.Paid,
    orderStatus: OrderStatus.Received,
    total: '$329',
    lines: [
      { id: 1, name: 'Magic Keyboard', image: img('7'), qty: 1, price: '$329' },
    ],
  },
]
