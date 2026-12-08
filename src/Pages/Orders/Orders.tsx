import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router'
import { Eye, Search } from 'lucide-react'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { PageHeader } from '../../components/ui/PageHeader'
import { Pagination } from '../../components/ui/Pagination'
import { Panel } from '../../components/ui/Panel'
import { ordersSeed } from './ordersData'
import { orderStatuses, orderStatusVariant } from './orderTypes'

const PAGE_SIZE = 7

export default function Orders() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<(typeof orderStatuses)[number]>('All statuses')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()

    return ordersSeed.filter((order) => {
      const matchesStatus = status === 'All statuses' || order.status === status
      const matchesQuery =
        !needle ||
        order.id.toLowerCase().includes(needle) ||
        order.customer.toLowerCase().includes(needle)
      return matchesStatus && matchesQuery
    })
  }, [query, status])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  return (
    <section className="grid gap-4 sm:gap-5" aria-labelledby="orders-title">
      <PageHeader
        titleId="orders-title"
        title="Orders"
        description="Inspect locked quotes, verify incoming funds, and record manual payouts."
      />

      <Panel className="overflow-hidden" contentClassName="grid gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="relative min-w-0 flex-1">
            <span className="sr-only">Search order or customer</span>
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setPage(1)
              }}
              placeholder="Search order or customer"
              className="h-11 w-full rounded-xl border border-border bg-surface-soft pr-3 pl-10 text-sm outline-none transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            />
          </label>

          <label className="shrink-0 sm:w-48">
            <span className="sr-only">Filter by status</span>
            <select
              value={status}
              onChange={(event) => {
                setStatus(event.target.value as typeof status)
                setPage(1)
              }}
              className="h-11 w-full appearance-none rounded-xl border border-border bg-surface-soft bg-[length:1rem] bg-[right_0.75rem_center] bg-no-repeat px-3 pr-9 text-sm font-medium text-text outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%23566a60' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' viewBox='0 0 24 24'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
              }}
            >
              {orderStatuses.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="overflow-hidden rounded-xl border border-border">
          <div className="overflow-x-auto overscroll-x-contain">
            <table className="min-w-[52rem] w-full border-collapse text-left text-sm">
              <thead className="bg-surface-soft">
                <tr className="text-[0.7rem] font-semibold tracking-wide text-text-muted uppercase">
                  <th className="px-4 py-3 font-semibold">Order</th>
                  <th className="px-4 py-3 font-semibold">Customer</th>
                  <th className="px-4 py-3 font-semibold">Direction</th>
                  <th className="px-4 py-3 text-right font-semibold">Transfer → Payout</th>
                  <th className="px-4 py-3 text-right font-semibold">Status</th>
                  <th className="px-4 py-3 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {pageItems.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-12 text-center text-sm text-text-muted">
                      No orders match your filters.
                    </td>
                  </tr>
                ) : (
                  pageItems.map((order) => (
                    <tr
                      key={order.id}
                      className="border-t border-border transition-colors hover:bg-secondary/50"
                    >
                      <td className="px-4 py-3.5">
                        <Badge>{order.id}</Badge>
                      </td>
                      <td className="px-4 py-3.5 font-medium text-text">{order.customer}</td>
                      <td className="px-4 py-3.5 text-text-muted">{order.direction}</td>
                      <td className="px-4 py-3.5 text-right font-medium tabular-nums text-text">
                        {order.transfer}
                        <span className="mx-1.5 text-text-muted">→</span>
                        {order.payout}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <Badge variant={orderStatusVariant[order.status]}>
                          {order.status}
                        </Badge>
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <Button
                          variant="secondary"
                          size="compact"
                          className="rounded-full px-3 py-1.5"
                          startIcon={<Eye />}
                          onClick={() => navigate(`/orders/${order.id}`)}
                        >
                          View
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <Pagination
          page={currentPage}
          pageSize={PAGE_SIZE}
          total={filtered.length}
          onPageChange={setPage}
        />
      </Panel>
    </section>
  )
}
