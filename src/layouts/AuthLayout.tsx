import { Outlet } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Logo from '@/components/common/Logo'

/** Каркас авторизации: 50/50 на desktop, только форма на mobile (ТЗ §6.1). */
export default function AuthLayout() {
  const { t } = useTranslation()
  return (
    <div className="flex min-h-screen">
      {/* Левая часть — тёмный градиент с логотипом (скрыта на < md). */}
      <div className="relative hidden w-1/2 flex-col justify-between bg-linear-to-br from-sidebar to-[#0d1018] p-10 text-sidebar-active md:flex">
        <Logo className="text-lg" asLink={false} />
        <div>
          <h2 className="text-3xl font-bold">{t('auth.welcome')}</h2>
          <p className="mt-2 text-sidebar-muted">
            Manage your store — products, orders, users and more.
          </p>
        </div>
        <span className="text-sm text-sidebar-muted">© fastcart</span>
      </div>

      {/* Правая часть — форма. */}
      <div className="flex w-full flex-col md:w-1/2">
        {/* Логотип сверху только на mobile. */}
        <div className="flex h-16 items-center px-6 md:hidden">
          <Logo asLink={false} />
        </div>
        <div className="flex flex-1 items-center justify-center">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
