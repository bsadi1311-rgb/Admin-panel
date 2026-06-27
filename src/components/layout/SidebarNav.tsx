import { Link, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/utils'
import { NAV_ITEMS, type NavItem } from '@/constants/navigation'
import { ROUTES } from '@/constants/routes'

/** Активен ли пункт для текущего пути. */
function isItemActive(item: NavItem, pathname: string): boolean {
  if (item.to === ROUTES.DASHBOARD) return pathname === ROUTES.DASHBOARD
  if (item.match) return pathname.startsWith(item.match)
  return pathname === item.to
}

interface SidebarNavProps {
  /** Вызывается при клике по пункту (закрыть drawer на мобиле). */
  onNavigate?: () => void
}

export default function SidebarNav({ onNavigate }: SidebarNavProps) {
  const { pathname } = useLocation()
  const { t } = useTranslation()

  return (
    <nav className="flex flex-col gap-1">
      {NAV_ITEMS.map((item) => {
        const active = isItemActive(item, pathname)
        const Icon = item.icon
        return (
          <Link
            key={item.labelKey}
            to={item.to}
            onClick={onNavigate}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors',
              active
                ? 'bg-sidebar-active text-sidebar-active-foreground'
                : 'text-sidebar-foreground hover:bg-white/5',
            )}
          >
            <Icon className="size-5 shrink-0" />
            <span>{t(item.labelKey)}</span>
          </Link>
        )
      })}
    </nav>
  )
}
