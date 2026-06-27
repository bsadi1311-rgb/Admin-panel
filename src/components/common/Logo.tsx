import { Link } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ROUTES } from '@/constants/routes'

interface LogoProps {
  className?: string
  /** Сделать логотип ссылкой на дашборд. */
  asLink?: boolean
}

/** Логотип «fastcart» (ТЗ §6). */
export default function Logo({ className, asLink = true }: LogoProps) {
  const content = (
    <span className={cn('flex items-center gap-2 font-bold', className)}>
      <ShoppingBag className="size-5" />
      fastcart
    </span>
  )

  if (asLink) {
    return <Link to={ROUTES.DASHBOARD}>{content}</Link>
  }
  return content
}
