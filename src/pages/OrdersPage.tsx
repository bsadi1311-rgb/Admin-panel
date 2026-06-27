import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Plus, Pencil, Trash2, Receipt, ChevronDown } from 'lucide-react'
import { toast } from 'react-toastify'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import DataTable, { type Column } from '@/components/common/DataTable'
import Pagination from '@/components/common/Pagination'
import Empty from '@/components/common/Empty'
import SearchInput from '@/components/common/SearchInput'
import StatusBadge from '@/components/common/StatusBadge'
import ConfirmDialog from '@/components/common/ConfirmDialog'
import { useDebounce } from '@/hooks/useDebounce'
import { buildRoute } from '@/constants/routes'
import { MOCK_ORDERS } from '@/features/orders/mock'
import type { Order } from '@/features/orders/types'

const PAGE_SIZE = 5
const FILTERS = ['Newest', 'Oldest'] as const
type Filter = (typeof FILTERS)[number]

export default function OrdersPage() {
  const navigate = useNavigate()
  const { t } = useTranslation()

  // ⚠️ Эндпоинтов /Order/* нет — работаем с локальной копией моков (§22).
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<Filter>('Newest')
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [deleteTarget, setDeleteTarget] = useState<'bulk' | string | null>(null)

  const debouncedSearch = useDebounce(search, 300)

  const filtered = useMemo(() => {
    const q = debouncedSearch.toLowerCase()
    const list = orders.filter(
      (o) =>
        o.customer.toLowerCase().includes(q) || o.id.toLowerCase().includes(q),
    )
    return filter === 'Oldest' ? [...list].reverse() : list
  }, [orders, debouncedSearch, filter])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const pageRows = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  )

  const handleSearchChange = (value: string) => {
    setSearch(value)
    setPage(1)
  }

  const toggleRow = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const pageIds = pageRows.map((o) => o.id)
  const allOnPageSelected =
    pageIds.length > 0 && pageIds.every((id) => selected.has(id))

  const toggleAllOnPage = () => {
    setSelected((prev) => {
      const next = new Set(prev)
      if (allOnPageSelected) pageIds.forEach((id) => next.delete(id))
      else pageIds.forEach((id) => next.add(id))
      return next
    })
  }

  const confirmDelete = () => {
    if (deleteTarget === 'bulk') {
      setOrders((prev) => prev.filter((o) => !selected.has(o.id)))
      toast.success(`${selected.size} order(s) deleted`)
      setSelected(new Set())
    } else if (deleteTarget) {
      setOrders((prev) => prev.filter((o) => o.id !== deleteTarget))
      setSelected((prev) => {
        const next = new Set(prev)
        next.delete(deleteTarget)
        return next
      })
      toast.success('Order deleted')
    }
    setDeleteTarget(null)
  }

  const columns: Column<Order>[] = [
    {
      key: 'select',
      className: 'w-10',
      header: (
        <Checkbox
          checked={allOnPageSelected}
          onCheckedChange={toggleAllOnPage}
          aria-label="Select all on page"
        />
      ),
      render: (o) => (
        <span onClick={(e) => e.stopPropagation()} className="inline-flex">
          <Checkbox
            checked={selected.has(o.id)}
            onCheckedChange={() => toggleRow(o.id)}
            aria-label={`Select order ${o.id}`}
          />
        </span>
      ),
    },
    {
      key: 'id',
      header: 'Order #',
      render: (o) => <span className="font-medium">#{o.id}</span>,
    },
    {
      key: 'date',
      header: 'Date',
      render: (o) => <span className="text-muted-foreground">{o.date}</span>,
    },
    { key: 'customer', header: 'Customer', render: (o) => o.customer },
    {
      key: 'payment',
      header: 'Payment',
      render: (o) => <StatusBadge status={o.paymentStatus} />,
    },
    {
      key: 'status',
      header: 'Order Status',
      render: (o) => <StatusBadge status={o.orderStatus} />,
    },
    {
      key: 'total',
      header: 'Total',
      render: (o) => <span className="font-medium">{o.total}</span>,
    },
    {
      key: 'action',
      className: 'w-20',
      header: 'Action',
      render: (o) => (
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              navigate(buildRoute.orderDetails(o.id))
            }}
            aria-label="Edit order"
            className="flex size-8 items-center justify-center rounded-lg text-blue-500 transition-colors hover:bg-blue-50 dark:hover:bg-blue-950/40"
          >
            <Pencil className="size-4" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setDeleteTarget(o.id)
            }}
            aria-label="Delete order"
            className="flex size-8 items-center justify-center rounded-lg text-destructive transition-colors hover:bg-destructive/10"
          >
            <Trash2 className="size-4" />
          </button>
        </div>
      ),
    },
  ]

  // Полностью пустой список (нет заказов вовсе) — большой empty-state (ТЗ §7.5).
  if (orders.length === 0) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">{t('orders.title')}</h1>
        <Empty
          icon={Receipt}
          title={t('orders.emptyTitle')}
          description={t('orders.emptyDescription')}
          action={
            <Button onClick={() => toast.info('Order creation is not available yet')}>
              <Plus className="mr-2 size-4" />
              {t('orders.addOrder')}
            </Button>
          }
        />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{t('orders.title')}</h1>
        <Button onClick={() => toast.info('Order creation is not available yet')}>
          <Plus className="mr-2 size-4" />
          {t('orders.addOrder')}
        </Button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <SearchInput
          value={search}
          onChange={handleSearchChange}
          placeholder={t('orders.searchPlaceholder')}
          className="max-w-xs"
        />

        <div className="flex items-center gap-2">
          {selected.size > 0 && (
            <Button
              variant="destructive"
              size="sm"
              onClick={() => setDeleteTarget('bulk')}
            >
              <Trash2 className="mr-2 size-4" />
              Delete ({selected.size})
            </Button>
          )}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                Filter: {filter}
                <ChevronDown className="ml-2 size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {FILTERS.map((f) => (
                <DropdownMenuItem
                  key={f}
                  onClick={() => {
                    setFilter(f)
                    setPage(1)
                  }}
                >
                  {f}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={pageRows}
        rowKey={(o) => o.id}
        onRowClick={(o) => navigate(buildRoute.orderDetails(o.id))}
        empty={
          <Empty
            icon={Receipt}
            title="No orders found"
            description="Try a different search term."
          />
        }
      />

      <Pagination
        page={safePage}
        totalPages={totalPages}
        onChange={setPage}
        totalRecord={filtered.length}
      />

      <ConfirmDialog
        open={deleteTarget !== null}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null)
        }}
        title={deleteTarget === 'bulk' ? 'Delete selected orders?' : 'Delete order?'}
        description="This action cannot be undone."
        confirmLabel="Delete"
        onConfirm={confirmDelete}
      />
    </div>
  )
}
