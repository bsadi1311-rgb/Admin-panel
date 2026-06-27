import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  Bell,
  Search,
  LogOut,
  User as UserIcon,
  ChevronDown,
} from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import Logo from '@/components/common/Logo'
import ThemeSwitcher from '@/components/common/ThemeSwitcher'
import LanguageSwitcher from '@/components/common/LanguageSwitcher'
import MobileMenu from './MobileMenu'
import { useAuth } from '@/hooks/useAuth'
import { useAppDispatch } from '@/redux/hooks'
import { logout } from '@/redux/slices/authSlice'
import { ROUTES } from '@/constants/routes'

/** Инициалы из имени или email. */
function getInitials(value: string): string {
  const source = value.trim()
  if (!source) return '?'
  const parts = source.split(/[\s@.]+/).filter(Boolean)
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('')
}

/** Верхняя панель: бургер/лого, поиск, уведомления, профиль (ТЗ §6.2). */
export default function Header() {
  const { user } = useAuth()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { t } = useTranslation()

  const displayName = user?.name || user?.email || 'Admin'

  const handleLogout = () => {
    dispatch(logout())
    navigate(ROUTES.LOGIN, { replace: true })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-20 flex h-16 items-center gap-3 bg-sidebar px-4 text-sidebar-foreground lg:left-64 lg:px-6">
      <MobileMenu />
      <div className="lg:hidden">
        <Logo className="text-sidebar-active" />
      </div>

      {/* Поиск (центр) */}
      <div className="relative mx-auto hidden w-full max-w-md md:block">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-sidebar-muted" />
        <input
          type="search"
          placeholder={t('header.searchPlaceholder')}
          className="h-9 w-full rounded-lg border border-sidebar-border bg-white/5 pl-9 pr-3 text-sm text-sidebar-active placeholder:text-sidebar-muted focus:outline-none focus:ring-2 focus:ring-ring/40"
        />
      </div>

      <div className="ml-auto flex items-center gap-1">
        <LanguageSwitcher />
        <ThemeSwitcher />

        <Button
          variant="ghost"
          size="icon"
          className="relative text-sidebar-foreground hover:bg-white/10 hover:text-sidebar-active"
          aria-label="Уведомления"
        >
          <Bell className="size-5" />
          {/* Бейдж кол-ва появится с API уведомлений (ТЗ §22 п.6). */}
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-white/10">
              <Avatar className="size-8">
                <AvatarFallback className="bg-white/15 text-xs text-sidebar-active">
                  {getInitials(displayName)}
                </AvatarFallback>
              </Avatar>
              <span className="hidden text-sm font-medium text-sidebar-active sm:inline">
                {displayName}
              </span>
              <ChevronDown className="hidden size-4 text-sidebar-muted sm:inline" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem asChild>
              <Link to={ROUTES.USERS}>
                <UserIcon className="size-4" />
                {t('header.profile')}
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout} variant="destructive">
              <LogOut className="size-4" />
              {t('header.logout')}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
