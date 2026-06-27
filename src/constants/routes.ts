/**
 * Карта роутов (ТЗ §5.2). Единый источник путей — без хардкода в компонентах.
 */
export const ROUTES = {
  // Public
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',

  // Admin
  DASHBOARD: '/',
  ORDERS: '/orders',
  ORDER_DETAILS: '/orders/:id',
  PRODUCTS: '/products',
  PRODUCT_NEW: '/products/new',
  PRODUCT_EDIT: '/products/:id/edit',
  CATEGORIES: '/other/categories',
  SUBCATEGORIES: '/other/subcategories',
  BRANDS: '/other/brands',
  BANNERS: '/other/banners',
  USERS: '/users',

  NOT_FOUND: '*',
} as const

/** Хелперы для путей с параметрами. */
export const buildRoute = {
  orderDetails: (id: string | number) => `/orders/${id}`,
  productEdit: (id: string | number) => `/products/${id}/edit`,
}
