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
    <div className="overflow-x-auto overscroll-x-contain">
      <table className="min-w-[44rem] w-full border-collapse text-left text-sm">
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
              <td className="px-3 py-3 font-medium text-text">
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
  )
}
