import { PageHeader } from '../../components/ui/PageHeader'
import { Panel } from '../../components/ui/Panel'
import { StatCard } from '../../components/ui/StatCard'
import { PriorityQueueCard } from './components/PriorityQueueCard'
import {
  RecentOrdersTable,
  type RecentOrder,
} from './components/RecentOrdersTable'

const metrics = [
  { label: 'Total orders', value: '7', hint: 'All exchange activity' },
  { label: 'Transfers to check', value: '1', hint: 'Desk verification' },
  { label: 'KYC waiting', value: '1', hint: 'Identity decisions' },
  { label: 'Open complaints', value: '1', hint: 'Customer follow-up' },
]

const queues = [
  {
    title: 'Transfers to verify',
    detail: 'YN-1048 · Adaeze Okonkwo',
    meta: '₦2,450,000 → ¥12,820',
    action: 'Review orders',
    to: '/orders',
  },
  {
    title: 'KYC waiting',
    detail: 'Chinedu Eze',
    meta: 'Submitted 12 Mar · 09:42',
    action: 'Review KYC',
    to: '/kyc-review',
  },
  {
    title: 'Open complaints',
    detail: 'CMP-204 · Adaeze Okonkwo',
    meta: 'Order YN-1042 · payout delay',
    action: 'Review complaints',
    to: '/complaints',
  },
]

const recentOrders: RecentOrder[] = [
  {
    id: 'YN-1051',
    customer: 'Ifeanyi Nwosu',
    direction: 'Naira → RMB',
    transfer: '₦980,000',
    payout: '¥5,120',
    status: 'Not confirmed',
  },
  {
    id: 'YN-1048',
    customer: 'Adaeze Okonkwo',
    direction: 'Naira → RMB',
    transfer: '₦2,450,000',
    payout: '¥12,820',
    status: 'Ready to check',
  },
  {
    id: 'YN-1045',
    customer: 'Chinedu Eze',
    direction: 'RMB → Naira',
    transfer: '¥8,400',
    payout: '₦1,610,000',
    status: 'Completed',
  },
  {
    id: 'YN-1042',
    customer: 'Adaeze Okonkwo',
    direction: 'Naira → RMB',
    transfer: '₦1,200,000',
    payout: '¥6,280',
    status: 'Complaint open',
  },
  {
    id: 'YN-1039',
    customer: 'Blessing Adeyemi',
    direction: 'RMB → Naira',
    transfer: '¥3,150',
    payout: '₦603,000',
    status: 'Completed',
  },
]

export default function Overview() {
  return (
    <section className="grid min-w-0 w-full gap-4 sm:gap-5" aria-labelledby="Overview-title">
      <PageHeader
        titleId="Overview-title"
        title="Operations overview"
        description="Monitor exchange activity and resolve the desk's priority queues."
        className="min-w-0"
      />

      <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <StatCard key={metric.label} {...metric} />
        ))}
      </div>

      <Panel
        title="Priority queues"
        titleId="priority-queues-title"
        className="min-w-0 overflow-hidden"
      >
        <div className="grid min-w-0 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {queues.map((queue) => (
            <PriorityQueueCard key={queue.title} {...queue} />
          ))}
        </div>
      </Panel>

      <Panel
        title="Recent orders"
        titleId="recent-orders-title"
        className="min-w-0 overflow-hidden"
      >
        <RecentOrdersTable orders={recentOrders} />
      </Panel>
    </section>
  )
}
