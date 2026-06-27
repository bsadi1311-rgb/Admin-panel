/* eslint-disable react-refresh/only-export-components -- модуль роутера, не fast-refresh компонент */
import { lazy, Suspense, type ComponentType } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { ROUTES } from '@/constants/routes'
import Loader from '@/components/loaders/Loader'
import AuthLayout from '@/layouts/AuthLayout'
import DashboardLayout from '@/layouts/DashboardLayout'
import ProtectedRoute from './ProtectedRoute'

// Все страницы — lazy (ТЗ §5.1, §14).
const LoginPage = lazy(() => import('@/pages/LoginPage'))
const RegisterPage = lazy(() => import('@/pages/RegisterPage'))
const ForgotPasswordPage = lazy(() => import('@/pages/ForgotPasswordPage'))
const ResetPasswordPage = lazy(() => import('@/pages/ResetPasswordPage'))
const DashboardPage = lazy(() => import('@/pages/DashboardPage'))
const OrdersPage = lazy(() => import('@/pages/OrdersPage'))
const OrderDetailsPage = lazy(() => import('@/pages/OrderDetailsPage'))
const ProductsPage = lazy(() => import('@/pages/ProductsPage'))
const ProductFormPage = lazy(() => import('@/pages/ProductFormPage'))
const CategoriesPage = lazy(() => import('@/pages/CategoriesPage'))
const SubCategoriesPage = lazy(() => import('@/pages/SubCategoriesPage'))
const BrandsPage = lazy(() => import('@/pages/BrandsPage'))
const BannersPage = lazy(() => import('@/pages/BannersPage'))
const UsersPage = lazy(() => import('@/pages/UsersPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

/** Оборачивает lazy-страницу в Suspense с полностраничным лоадером. */
const withSuspense = (Component: ComponentType) => (
  <Suspense fallback={<Loader />}>
    <Component />
  </Suspense>
)

export const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [
      { path: ROUTES.LOGIN, element: withSuspense(LoginPage) },
      { path: ROUTES.REGISTER, element: withSuspense(RegisterPage) },
      {
        path: ROUTES.FORGOT_PASSWORD,
        element: withSuspense(ForgotPasswordPage),
      },
      { path: ROUTES.RESET_PASSWORD, element: withSuspense(ResetPasswordPage) },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          { path: ROUTES.DASHBOARD, element: withSuspense(DashboardPage) },
          { path: ROUTES.ORDERS, element: withSuspense(OrdersPage) },
          {
            path: ROUTES.ORDER_DETAILS,
            element: withSuspense(OrderDetailsPage),
          },
          { path: ROUTES.PRODUCTS, element: withSuspense(ProductsPage) },
          { path: ROUTES.PRODUCT_NEW, element: withSuspense(ProductFormPage) },
          { path: ROUTES.PRODUCT_EDIT, element: withSuspense(ProductFormPage) },
          { path: ROUTES.CATEGORIES, element: withSuspense(CategoriesPage) },
          {
            path: ROUTES.SUBCATEGORIES,
            element: withSuspense(SubCategoriesPage),
          },
          { path: ROUTES.BRANDS, element: withSuspense(BrandsPage) },
          { path: ROUTES.BANNERS, element: withSuspense(BannersPage) },
          { path: ROUTES.USERS, element: withSuspense(UsersPage) },
        ],
      },
    ],
  },
  { path: ROUTES.NOT_FOUND, element: withSuspense(NotFoundPage) },
])
