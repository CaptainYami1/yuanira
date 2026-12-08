import type { BadgeProps } from '../../components/ui/Badge'

export type ComplaintStatus = 'Open' | 'Closed'

export type Complaint = {
  id: string
  customer: string
  customerId: string
  orderId: string
  reason: string
  status: ComplaintStatus
  when: string
}

export const complaintStatusVariant: Record<
  ComplaintStatus,
  NonNullable<BadgeProps['variant']>
> = {
  Open: 'danger',
  Closed: 'success',
}
