import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ROUTES } from '@/constants/routes'
import { MOCK_TOP_SELLING } from '../mock'

/** Топ-5 продаваемых товаров (ТЗ §7.4). */
export default function TopSellingProducts() {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Top selling products</h2>
        <Link
          to={ROUTES.PRODUCTS}
          className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          See All <ArrowRight className="size-4" />
        </Link>
      </div>
      <ul className="space-y-3">
        {MOCK_TOP_SELLING.map((product) => (
          <li key={product.id} className="flex items-center gap-3">
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="size-10 shrink-0 rounded-lg object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{product.name}</p>
              <p className="truncate text-xs text-muted-foreground">
                {product.category}
              </p>
            </div>
            <span className="text-sm font-medium">{product.sales} sold</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
