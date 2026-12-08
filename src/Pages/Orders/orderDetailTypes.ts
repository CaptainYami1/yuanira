import type { OrderStatus } from './orderTypes'

export type ReceiptSource = 'customer' | 'admin'

export type OrderReceipt = {
  id: string
  source: ReceiptSource
  fileName: string
  uploadedAt: string
  previewUrl: string
}

export type QuoteLine = {
  label: string
  value: string
  emphasize?: boolean
}

export type OrderDetail = {
  id: string
  status: OrderStatus
  customer: string
  customerId?: string
  direction: 'Naira → RMB' | 'RMB → Naira'
  quoteLines: QuoteLine[]
  quoteNote: string
  narration: string
  customerReference: string
  payInAccount: string
  payoutAccount: string
  nameCheck: string
  payoutReference: string
  deskNote: string
  handledBy: string
  rejectionReason?: string
  complaintId?: string
  receipts: OrderReceipt[]
}
