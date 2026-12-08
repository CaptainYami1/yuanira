import type { BadgeProps } from '../../components/ui/Badge'

export type OrderStatus =
  | 'Not confirmed'
  | 'Ready to check'
  | 'Complaint open'
  | 'Completed'
  | 'Rejected'

export type Order = {
  id: string
  customer: string
  direction: string
  transfer: string
  payout: string
  status: OrderStatus
}

export const orderStatusVariant: Record<OrderStatus, NonNullable<BadgeProps['variant']>> = {
  'Not confirmed': 'warning',
  'Ready to check': 'info',
  'Complaint open': 'danger',
  Completed: 'success',
  Rejected: 'danger',
}

export const orderStatuses: Array<OrderStatus | 'All statuses'> = [
  'All statuses',
  'Not confirmed',
  'Ready to check',
  'Complaint open',
  'Completed',
  'Rejected',
]
