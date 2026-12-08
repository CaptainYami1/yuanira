import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from './Button'

export type PaginationProps = {
  page: number
  pageSize: number
  total: number
  onPageChange: (page: number) => void
  className?: string
}

export function Pagination({
  page,
  pageSize,
  total,
  onPageChange,
  className = '',
}: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const current = Math.min(Math.max(page, 1), totalPages)
  const from = total === 0 ? 0 : (current - 1) * pageSize + 1
  const to = Math.min(current * pageSize, total)

  return (
    <div
      className={`flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between ${className}`}
    >
      <p className="text-sm text-text-muted">
        Showing <span className="font-semibold text-text">{from}</span>
        –<span className="font-semibold text-text">{to}</span> of{' '}
        <span className="font-semibold text-text">{total}</span>
      </p>
      <div className="flex items-center gap-2">
        <Button
          variant="secondary"
          size="compact"
          className="rounded-full px-3 py-1.5"
          startIcon={<ChevronLeft />}
          disabled={current <= 1}
          onClick={() => onPageChange(current - 1)}
        >
          Prev
        </Button>
        <span className="min-w-20 text-center text-sm font-semibold text-text">
          {current} / {totalPages}
        </span>
        <Button
          variant="secondary"
          size="compact"
          className="rounded-full px-3 py-1.5"
          endIcon={<ChevronRight />}
          disabled={current >= totalPages}
          onClick={() => onPageChange(current + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  )
}
