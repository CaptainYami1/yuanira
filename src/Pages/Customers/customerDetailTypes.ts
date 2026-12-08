import type { KycStatus } from './customerTypes'
import type { OrderStatus } from '../Orders/orderTypes'

export type CustomerDocument = {
  id: string
  kind: 'id' | 'selfie'
  label: string
  fileName: string
  previewUrl: string
}

export type SavedAccount = {
  primary: string
  secondary: string
}

export type CustomerOrderSummary = {
  id: string
  status: OrderStatus
  direction: string
}

export type CustomerComplaintSummary = {
  id: string
  status: string
  orderId: string
}

export type CustomerDetail = {
  id: string
  name: string
  email: string
  phone: string
  city: string
  kyc: KycStatus
  dateOfBirth: string
  address: string
  idType: string
  idNumber: string
  submittedAt: string
  reviewedAt: string
  resubmitReason?: string
  documents: CustomerDocument[]
  savedAccounts: SavedAccount[]
  orders: CustomerOrderSummary[]
  complaints: CustomerComplaintSummary[]
}
