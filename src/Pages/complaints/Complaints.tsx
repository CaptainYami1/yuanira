import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router'
import { Eye } from 'lucide-react'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { PageHeader } from '../../components/ui/PageHeader'
import { Pagination } from '../../components/ui/Pagination'
import { Panel } from '../../components/ui/Panel'
import { complaintsSeed } from './complaintsData'
import { complaintStatusVariant } from './complaintTypes'

const PAGE_SIZE = 7

type Filter = 'Open' | 'All'

export default function Complaints() {
  const navigate = useNavigate()
  const [filter, setFilter] = useState<Filter>('Open')
  const [page, setPage] = useState(1)

  const filtered = useMemo(
    () =>
      filter === 'All'
        ? complaintsSeed
        : complaintsSeed.filter((complaint) => complaint.status === 'Open'),
    [filter],
  )

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  return (
    <section className="grid gap-4 sm:gap-5" aria-labelledby="complaints-title">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <PageHeader
          titleId="complaints-title"
          title="Complaints"
          description="Resolve disputes while keeping a record of the earlier decision."
        />
        <div
          className="inline-flex w-fit rounded-full border border-border bg-surface p-1"
          role="group"
          aria-label="Complaint filters"
        >
          {(['Open', 'All'] as const).map((option) => {
            const active = filter === option
            return (
              <button
                key={option}
                type="button"
                onClick={() => {
                  setFilter(option)
                  setPage(1)
                }}
                className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'text-text hover:bg-surface-soft'
                }`}
              >
                {option}
              </button>
            )
          })}
        </div>
      </div>

      <Panel className="overflow-hidden" contentClassName="grid gap-4">
        <div className="overflow-hidden rounded-xl border border-border">
          <div className="overflow-x-auto overscroll-x-contain">
            <table className="min-w-[52rem] w-full border-collapse text-left text-sm">
              <thead className="bg-surface-soft">
                <tr className="text-[0.7rem] font-semibold tracking-wide text-text-muted uppercase">
                  <th className="px-4 py-3 font-semibold">Complaint</th>
                  <th className="px-4 py-3 font-semibold">Customer</th>
                  <th className="px-4 py-3 font-semibold">Order</th>
                  <th className="px-4 py-3 font-semibold">Reason</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">When</th>
                  <th className="px-4 py-3 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {pageItems.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-12 text-center text-sm text-text-muted">
                      No complaints in this view.
                    </td>
                  </tr>
                ) : (
                  pageItems.map((complaint) => (
                    <tr
                      key={complaint.id}
                      className="border-t border-border transition-colors hover:bg-secondary/50"
                    >
                      <td className="px-4 py-3.5">
                        <Badge>{complaint.id}</Badge>
                      </td>
                      <td className="px-4 py-3.5 font-medium text-text">{complaint.customer}</td>
                      <td className="px-4 py-3.5">
                        <button
                          type="button"
                          className="cursor-pointer font-semibold text-primary underline-offset-2 hover:underline"
                          onClick={() => navigate(`/orders/${complaint.orderId}`)}
                        >
                          {complaint.orderId}
                        </button>
                      </td>
                      <td className="px-4 py-3.5 text-text">{complaint.reason}</td>
                      <td className="px-4 py-3.5">
                        <Badge variant={complaintStatusVariant[complaint.status]}>
                          {complaint.status}
                        </Badge>
                      </td>
                      <td className="px-4 py-3.5 text-text-muted">{complaint.when}</td>
                      <td className="px-4 py-3.5 text-right">
                        <Button
                          variant="secondary"
                          size="compact"
                          className="rounded-full px-3 py-1.5"
                          startIcon={<Eye />}
                          onClick={() => navigate(`/complaints/${complaint.id}`)}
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
