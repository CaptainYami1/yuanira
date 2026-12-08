import type { BadgeProps } from '../../components/ui/Badge'

export type KycStatus = 'Approved' | 'In review' | 'Resubmit'

export type Customer = {
  id: string
  name: string
  email: string
  phone: string
  city: string
  kyc: KycStatus
  orders: number
}

export const kycStatusVariant: Record<KycStatus, NonNullable<BadgeProps['variant']>> = {
  Approved: 'success',
  'In review': 'warning',
  Resubmit: 'danger',
}
