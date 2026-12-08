import {
  ArrowLeftRight,
  CircleDot,
  LayoutGrid,
  ScrollText,
  SquareStack,
  User,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { customersSeed } from '../Pages/Customers/customersData'
import { openComplaintsCount } from '../Pages/complaints/complaintsData'

const pendingKycCount = customersSeed.filter((customer) => customer.kyc === 'In review').length

export type NavItem = {
  label: string
  to: string
  icon: LucideIcon
  badge?: number
}

export type NavSection = {
  label: string
  items: NavItem[]
}

export const navSections: NavSection[] = [
  {
    label: 'Workspace',
    items: [
      { label: 'Overview', to: '/overview', icon: LayoutGrid },
      { label: 'Orders', to: '/orders', icon: ArrowLeftRight, badge: 1 },
      { label: 'Customers', to: '/customers', icon: User },
      { label: 'KYC review', to: '/kyc-review', icon: SquareStack, badge: pendingKycCount },
      { label: 'Complaints', to: '/complaints', icon: CircleDot, badge: openComplaintsCount },
    ],
  },
  {
    label: 'Configuration',
    items: [
      { label: 'Rates & charges', to: '/rates-charges', icon: Zap },
      { label: 'Receiving accounts', to: '/receiving-accounts', icon: ScrollText },
      { label: 'Admin accounts', to: '/admin-accounts', icon: User },
    ],
  },
]

export const navItems = navSections.flatMap((section) => section.items)

export function getPageTitle(pathname: string) {
  const match = navItems.find(
    (item) => pathname === item.to || pathname.startsWith(`${item.to}/`),
  )
  return match?.label ?? 'Desk'
}
