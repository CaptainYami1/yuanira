import type { ComplaintDetail } from './complaintDetailTypes'
import { complaintsSeed } from './complaintsData'

const proofPreview = (label: string) =>
  `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='840' viewBox='0 0 640 840'%3E%3Crect width='640' height='840' fill='%23eaf4ee'/%3E%3Crect x='48' y='48' width='544' height='744' rx='24' fill='%23ffffff' stroke='%23e0e9e3' stroke-width='4'/%3E%3Ctext x='320' y='160' text-anchor='middle' font-family='Segoe UI,Arial' font-size='26' font-weight='700' fill='%23103f36'%3EProof%3C/text%3E%3Ctext x='320' y='210' text-anchor='middle' font-family='Segoe UI,Arial' font-size='18' fill='%23566a60'%3E${encodeURIComponent(label)}%3C/text%3E%3Crect x='96' y='280' width='448' height='18' rx='9' fill='%23e0e9e3'/%3E%3Crect x='96' y='320' width='360' height='18' rx='9' fill='%23e0e9e3'/%3E%3Crect x='96' y='400' width='448' height='240' rx='16' fill='%23f3f9f5' stroke='%23e0e9e3'/%3E%3C/svg%3E`

const detailsById: Record<string, Omit<ComplaintDetail, 'id' | 'status' | 'customer' | 'customerId' | 'orderId' | 'reason' | 'when'>> = {
  'CMP-204': {
    orderStatus: 'Complaint open',
    message:
      'The order was marked complete, but the naira is not in my GTBank account ending 9934.',
    expectedAmount: '₦103,425.00',
    account: 'GTBank · 0048219934',
    originalDecision: 'Completed · GTB-220184',
    originalNote: 'Naira sent to GTBank 0048219934.',
    messages: [
      {
        id: 'msg-1',
        from: 'customer',
        body: 'The order was marked complete, but the naira is not in my GTBank account ending 9934.',
        at: '4 Dec, 08:34',
      },
    ],
    proofs: [],
  },
}

export function getComplaintDetail(complaintId: string): ComplaintDetail | undefined {
  const complaint = complaintsSeed.find((item) => item.id === complaintId)
  if (!complaint) return undefined

  const extra = detailsById[complaint.id]
  if (extra) {
    return {
      id: complaint.id,
      status: complaint.status,
      customer: complaint.customer,
      customerId: complaint.customerId,
      orderId: complaint.orderId,
      reason: complaint.reason,
      when: complaint.when,
      ...extra,
    }
  }

  return {
    id: complaint.id,
    status: complaint.status,
    customer: complaint.customer,
    customerId: complaint.customerId,
    orderId: complaint.orderId,
    orderStatus: complaint.status === 'Open' ? 'Complaint open' : 'Completed',
    reason: complaint.reason,
    message: complaint.reason,
    when: complaint.when,
    expectedAmount: '—',
    account: '—',
    originalDecision: '—',
    originalNote: '—',
    messages: [
      {
        id: `${complaint.id}-msg`,
        from: 'customer',
        body: complaint.reason,
        at: complaint.when,
      },
    ],
    proofs: complaint.status === 'Closed'
      ? [
          {
            id: `${complaint.id}-proof`,
            fileName: `${complaint.id.toLowerCase()}-proof.png`,
            uploadedAt: complaint.when,
            previewUrl: proofPreview(complaint.id),
          },
        ]
      : [],
  }
}
