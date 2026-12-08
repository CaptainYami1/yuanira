import type { ComplaintStatus } from './complaintTypes'

export type ComplaintProof = {
  id: string
  fileName: string
  uploadedAt: string
  previewUrl: string
}

export type ComplaintMessage = {
  id: string
  from: 'customer' | 'admin'
  body: string
  at: string
  proof?: ComplaintProof
}

export type ComplaintDetail = {
  id: string
  status: ComplaintStatus
  customer: string
  customerId: string
  orderId: string
  orderStatus: string
  reason: string
  message: string
  when: string
  expectedAmount: string
  account: string
  originalDecision: string
  originalNote: string
  messages: ComplaintMessage[]
  proofs: ComplaintProof[]
}
