import { Badge } from '../../../components/ui/Badge'

export type OrderStatus = 'Not confirmed' | 'Ready to check' | 'Complaint open' | 'Completed'

const statusVariant: Record<OrderStatus, 'warning' | 'info' | 'danger' | 'success'> = {
  'Not confirmed': 'warning',
  'Ready to check': 'info',
  'Complaint open': 'danger',
  Completed: 'success',
}

export type RecentOrder = {
  id: string
  customer: string
  direction: string
  transfer: string
  payout: string
  status: OrderStatus
}

type RecentOrdersTableProps = {
  orders: RecentOrder[]
}

export function RecentOrdersTable({ orders }: RecentOrdersTableProps) {
  return (
    <>
      <div className="grid gap-3 md:hidden">
        {orders.map((order) => (
          <article
            key={order.id}
            className="grid gap-2 rounded-xl border border-border bg-surface-soft p-3.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge>{order.id}</Badge>
              <Badge variant={statusVariant[order.status]}>{order.status}</Badge>
            </div>
            <p className="text-sm font-semibold text-text">{order.customer}</p>
            <p className="text-xs text-text-muted">{order.direction}</p>
            <p className="text-sm font-medium tabular-nums text-text">
              {order.transfer}
              <span className="mx-1.5 text-text-muted">→</span>
              {order.payout}
            </p>
          </article>
        ))}
      </div>

      <div className="-mx-1 hidden overflow-x-auto overscroll-x-contain px-1 md:block">
        <table className="min-w-[40rem] w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border text-[0.7rem] font-semibold tracking-wide text-text-muted uppercase">
              <th className="py-2.5 pr-3 font-semibold">Order</th>
              <th className="px-3 py-2.5 font-semibold">Customer</th>
              <th className="px-3 py-2.5 font-semibold">Direction</th>
              <th className="px-3 py-2.5 font-semibold">Transfer → Payout</th>
              <th className="py-2.5 pl-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-border last:border-b-0">
                <td className="py-3 pr-3">
                  <Badge>{order.id}</Badge>
                </td>
                <td className="px-3 py-3 font-medium text-text">{order.customer}</td>
                <td className="px-3 py-3 text-text-muted">{order.direction}</td>
                <td className="px-3 py-3 font-medium tabular-nums text-text">
                  {order.transfer}
                  <span className="mx-1.5 text-text-muted">→</span>
                  {order.payout}
                </td>
                <td className="py-3 pl-3">
                  <Badge variant={statusVariant[order.status]}>{order.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
