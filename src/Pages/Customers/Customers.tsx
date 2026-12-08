import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router'
import { Eye, Search } from 'lucide-react'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { PageHeader } from '../../components/ui/PageHeader'
import { Pagination } from '../../components/ui/Pagination'
import { Panel } from '../../components/ui/Panel'
import { customersSeed } from './customersData'
import { kycStatusVariant } from './customerTypes'

const PAGE_SIZE = 7

export default function Customers() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return customersSeed

    return customersSeed.filter(
      (customer) =>
        customer.name.toLowerCase().includes(needle) ||
        customer.phone.includes(needle) ||
        customer.email.toLowerCase().includes(needle) ||
        customer.city.toLowerCase().includes(needle),
    )
  }, [query])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  return (
    <section className="grid gap-4 sm:gap-5" aria-labelledby="customers-title">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <PageHeader
          titleId="customers-title"
          title="Customers"
          description="Review profiles, payout accounts, and exchange history."
        />
        <label className="relative w-full shrink-0 sm:max-w-xs">
          <span className="sr-only">Search name or phone</span>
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
            placeholder="Search name or phone"
            className="h-11 w-full rounded-xl border border-border bg-surface pr-3 pl-10 text-sm outline-none transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          />
        </label>
      </div>

      <Panel className="overflow-hidden" contentClassName="grid gap-4">
        <div className="overflow-hidden rounded-xl border border-border">
          <div className="overflow-x-auto overscroll-x-contain">
            <table className="min-w-[48rem] w-full border-collapse text-left text-sm">
              <thead className="bg-surface-soft">
                <tr className="text-[0.7rem] font-semibold tracking-wide text-text-muted uppercase">
                  <th className="px-4 py-3 font-semibold">Name</th>
                  <th className="px-4 py-3 font-semibold">Phone</th>
                  <th className="px-4 py-3 font-semibold">City</th>
                  <th className="px-4 py-3 font-semibold">KYC</th>
                  <th className="px-4 py-3 text-right font-semibold">Orders</th>
                  <th className="px-4 py-3 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {pageItems.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-12 text-center text-sm text-text-muted">
                      No customers match your search.
                    </td>
                  </tr>
                ) : (
                  pageItems.map((customer) => (
                    <tr
                      key={customer.id}
                      className="border-t border-border transition-colors hover:bg-secondary/50"
                    >
                      <td className="px-4 py-3.5">
                        <div className="grid gap-1">
                          <Badge className="w-fit">{customer.name}</Badge>
                          <span className="text-xs text-text-muted">{customer.email}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 tabular-nums text-text">{customer.phone}</td>
                      <td className="px-4 py-3.5 text-text">{customer.city}</td>
                      <td className="px-4 py-3.5">
                        <Badge variant={kycStatusVariant[customer.kyc]}>{customer.kyc}</Badge>
                      </td>
                      <td className="px-4 py-3.5 text-right font-semibold tabular-nums text-text">
                        {customer.orders}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <Button
                          variant="secondary"
                          size="compact"
                          className="rounded-full px-3 py-1.5"
                          startIcon={<Eye />}
                          onClick={() => navigate(`/customers/${customer.id}`)}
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
