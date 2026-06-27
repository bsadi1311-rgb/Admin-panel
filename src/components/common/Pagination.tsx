import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PaginationProps {
  page: number
  totalPages: number
  onChange: (page: number) => void
  /** Всего записей — для подписи «N Results». */
  totalRecord?: number
  className?: string
}

/** Диапазон страниц с многоточием: 1 … (page-1) page (page+1) … last (ТЗ §8 Pagination). */
function getPageRange(page: number, total: number): (number | 'ellipsis')[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }
  const pages: (number | 'ellipsis')[] = [1]
  const start = Math.max(2, page - 1)
  const end = Math.min(total - 1, page + 1)

  if (start > 2) pages.push('ellipsis')
  for (let p = start; p <= end; p++) pages.push(p)
  if (end < total - 1) pages.push('ellipsis')

  pages.push(total)
  return pages
}

export default function Pagination({
  page,
  totalPages,
  onChange,
  totalRecord,
  className,
}: PaginationProps) {
  if (totalPages <= 1 && !totalRecord) return null

  const goTo = (p: number) => {
    if (p >= 1 && p <= totalPages && p !== page) onChange(p)
  }

  return (
    <div className={cn('flex items-center justify-between gap-4', className)}>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => goTo(page - 1)}
          disabled={page <= 1}
          aria-label="Предыдущая страница"
          className="flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-muted disabled:opacity-40"
        >
          <ChevronLeft className="size-4" />
        </button>

        {getPageRange(page, totalPages).map((item, i) =>
          item === 'ellipsis' ? (
            <span key={`e-${i}`} className="px-2 text-muted-foreground">
              …
            </span>
          ) : (
            <button
              key={item}
              type="button"
              onClick={() => goTo(item)}
              aria-current={item === page ? 'page' : undefined}
              className={cn(
                'flex size-9 items-center justify-center rounded-lg border text-sm transition-colors',
                item === page
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border hover:bg-muted',
              )}
            >
              {item}
            </button>
          ),
        )}

        <button
          type="button"
          onClick={() => goTo(page + 1)}
          disabled={page >= totalPages}
          aria-label="Следующая страница"
          className="flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-muted disabled:opacity-40"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>

      {typeof totalRecord === 'number' && (
        <span className="text-sm text-muted-foreground">
          {totalRecord} Results
        </span>
      )}
    </div>
  )
}
