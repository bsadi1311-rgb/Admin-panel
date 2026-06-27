import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/utils'
import { ROUTES } from '@/constants/routes'

const TABS = [
  { labelKey: 'categories.title', to: ROUTES.CATEGORIES },
  { labelKey: 'categories.subCategories', to: ROUTES.SUBCATEGORIES },
  { labelKey: 'categories.brands', to: ROUTES.BRANDS },
  { labelKey: 'categories.banners', to: ROUTES.BANNERS },
] as const

/** Общий таб-навигатор для раздела /other/* (ТЗ §7.8–7.10). */
export default function OtherTabs() {
  const { t } = useTranslation()
  return (
    <div className="inline-flex rounded-lg border border-border bg-muted p-1">
      {TABS.map(({ labelKey, to }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            cn(
              'rounded-md px-4 py-1.5 text-sm font-medium transition-colors',
              isActive
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground',
            )
          }
        >
          {t(labelKey)}
        </NavLink>
      ))}
    </div>
  )
}
