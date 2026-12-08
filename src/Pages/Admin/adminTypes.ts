import type { BadgeProps } from '../../components/ui/Badge'

export type AdminRole = 'Super admin' | 'Desk admin' | 'Viewer'
export type AdminStatus = 'Active' | 'Suspended'

export type AdminUser = {
  id: string
  name: string
  email: string
  role: AdminRole
  status: AdminStatus
  createdAt: string
}

export const adminRoles: AdminRole[] = ['Super admin', 'Desk admin', 'Viewer']

export const adminStatusVariant: Record<AdminStatus, NonNullable<BadgeProps['variant']>> = {
  Active: 'success',
  Suspended: 'warning',
}
