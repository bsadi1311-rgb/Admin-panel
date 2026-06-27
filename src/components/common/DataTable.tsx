import { type ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Skeleton } from '@/components/ui/skeleton'

export interface Column<T> {
  key: string
  header: ReactNode
  render?: (row: T) => ReactNode
  className?: string
}

interface DataTableProps<T> {
  columns: Column<T>[]
  data: T[]
  rowKey: (row: T) => string | number
  loading?: boolean
  skeletonRows?: number
  /** Контент при пустом списке (например <Empty />). */
  empty?: ReactNode
  onRowClick?: (row: T) => void
  /** Карточный режим на мобиле (< md). По умолчанию включён (ТЗ §13). */
  mobileCards?: boolean
}

/** Универсальная таблица: на десктопе — таблица, на мобиле (< md) — карточки (ТЗ §8, §13). */
export default function DataTable<T>({
  columns,
  data,
  rowKey,
  loading = false,
  skeletonRows = 5,
  empty,
  onRowClick,
  mobileCards = true,
}: DataTableProps<T>) {
  const showEmpty = !loading && data.length === 0

  return (
    <>
      {/* ─── Desktop / tablet: таблица (≥ md, либо всегда если mobileCards=false) ─── */}
      <div
        className={cn(
          'w-full overflow-x-auto rounded-xl border border-border',
          mobileCards && 'hidden md:block',
        )}
      >
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-left text-muted-foreground">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={cn('px-4 py-3 font-medium', col.className)}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading &&
              Array.from({ length: skeletonRows }).map((_, i) => (
                <tr
                  key={`sk-${i}`}
                  className="border-b border-border last:border-0"
                >
                  {columns.map((col) => (
                    <td key={col.key} className="px-4 py-3">
                      <Skeleton className="h-4 w-full max-w-30" />
                    </td>
                  ))}
                </tr>
              ))}

            {!loading &&
              data.map((row) => (
                <tr
                  key={rowKey(row)}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  className={cn(
                    'border-b border-border last:border-0',
                    onRowClick && 'cursor-pointer hover:bg-muted/40',
                  )}
                >
                  {columns.map((col) => (
                    <td key={col.key} className={cn('px-4 py-3', col.className)}>
                      {col.render ? col.render(row) : null}
                    </td>
                  ))}
                </tr>
              ))}

            {showEmpty && (
              <tr>
                <td colSpan={columns.length} className="px-4 py-0">
                  {empty}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ─── Mobile: карточки (< md) ─── */}
      {mobileCards && (
        <div className="space-y-3 md:hidden">
          {loading &&
            Array.from({ length: skeletonRows }).map((_, i) => (
              <div
                key={`skc-${i}`}
                className="space-y-2 rounded-xl border border-border p-4"
              >
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-4 w-1/3" />
              </div>
            ))}

          {!loading &&
            data.map((row) => (
              <div
                key={rowKey(row)}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                className={cn(
                  'rounded-xl border border-border bg-card p-4',
                  onRowClick && 'cursor-pointer hover:bg-muted/40',
                )}
              >
                {columns.map((col) => {
                  const label =
                    typeof col.header === 'string' ? col.header : null
                  return (
                    <div
                      key={col.key}
                      className="flex items-center justify-between gap-3 border-b border-border py-2 last:border-0 first:pt-0 last:pb-0"
                    >
                      {label && (
                        <span className="shrink-0 text-xs font-medium text-muted-foreground">
                          {label}
                        </span>
                      )}
                      <div className={cn('min-w-0', label ? 'text-right' : 'w-full')}>
                        {col.render ? col.render(row) : null}
                      </div>
                    </div>
                  )
                })}
              </div>
            ))}

          {showEmpty && (
            <div className="rounded-xl border border-border">{empty}</div>
          )}
        </div>
      )}
    </>
  )
}
