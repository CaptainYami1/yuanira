import type { OrderDetail, OrderReceipt } from './orderDetailTypes'
import { ordersSeed } from './ordersData'

const receiptPreview = (label: string, tone: 'mint' | 'sand') => {
  const bg = tone === 'mint' ? '%23eaf4ee' : '%23f8efdc'
  const ink = '%23103f36'
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='840' viewBox='0 0 640 840'%3E%3Crect width='640' height='840' fill='${bg}'/%3E%3Crect x='48' y='48' width='544' height='744' rx='24' fill='%23ffffff' stroke='%23e0e9e3' stroke-width='4'/%3E%3Ctext x='320' y='140' text-anchor='middle' font-family='Segoe UI,Arial' font-size='28' font-weight='700' fill='${ink}'%3EPayment receipt%3C/text%3E%3Ctext x='320' y='190' text-anchor='middle' font-family='Segoe UI,Arial' font-size='18' fill='%23566a60'%3E${encodeURIComponent(label)}%3C/text%3E%3Crect x='96' y='250' width='448' height='18' rx='9' fill='%23e0e9e3'/%3E%3Crect x='96' y='290' width='360' height='18' rx='9' fill='%23e0e9e3'/%3E%3Crect x='96' y='330' width='400' height='18' rx='9' fill='%23e0e9e3'/%3E%3Crect x='96' y='420' width='448' height='220' rx='16' fill='%23f3f9f5' stroke='%23e0e9e3'/%3E%3Ctext x='320' y='540' text-anchor='middle' font-family='Segoe UI,Arial' font-size='20' fill='${ink}'%3EYuanira desk copy%3C/text%3E%3C/svg%3E`
}

const customerReceipt = (id: string, when: string): OrderReceipt => ({
  id: `${id}-customer`,
  source: 'customer',
  fileName: `${id.toLowerCase()}-customer-receipt.png`,
  uploadedAt: when,
  previewUrl: receiptPreview(`${id} · Customer`, 'mint'),
})

const adminReceipt = (id: string, when: string): OrderReceipt => ({
  id: `${id}-admin`,
  source: 'admin',
  fileName: `${id.toLowerCase()}-admin-receipt.png`,
  uploadedAt: when,
  previewUrl: receiptPreview(`${id} · Admin`, 'sand'),
})

const detailsById: Record<string, Omit<OrderDetail, 'id' | 'status' | 'customer' | 'direction'>> = {
  'YN-1051': {
    quoteLines: [
      { label: 'Naira to exchange', value: '₦100,000.00' },
      { label: 'Rate', value: '₦222 per ¥1' },
      { label: 'Charge rate', value: '₦1,500 per ₦100,000' },
      { label: 'Charge', value: '₦1,500.00' },
      { label: 'Total to transfer', value: '₦101,500.00', emphasize: true },
      { label: 'You receive', value: '¥450.45', emphasize: true },
    ],
    quoteNote: 'The charge is added to the naira you transfer. The yuan you receive does not change.',
    narration: 'YN-1051',
    customerReference: '—',
    payInAccount: 'GTBank · 0123456789 · Yuanira Collections Ltd',
    payoutAccount: 'WeChat · emeka.nwosu · Emeka Nwosu',
    nameCheck: 'Matches KYC',
    payoutReference: '—',
    deskNote: '—',
    handledBy: '—',
    receipts: [],
  },
  'YN-1048': {
    quoteLines: [
      { label: 'Naira to exchange', value: '₦222,000.00' },
      { label: 'Rate', value: '₦222 per ¥1' },
      { label: 'Charge rate', value: '₦1,500 per ₦100,000' },
      { label: 'Charge', value: '₦3,330.00' },
      { label: 'Total to transfer', value: '₦225,330.00', emphasize: true },
      { label: 'You receive', value: '¥1,000.00', emphasize: true },
    ],
    quoteNote: 'The charge is added to the naira you transfer. The yuan you receive does not change.',
    narration: 'YN-1048',
    customerReference: '—',
    payInAccount: 'GTBank · 0123456789 · Yuanira Collections Ltd',
    payoutAccount: 'Alipay · adaeze.ok · Adaeze Okonkwo',
    nameCheck: 'Does not match KYC',
    payoutReference: '—',
    deskNote: '—',
    handledBy: '—',
    receipts: [
      customerReceipt('YN-1048', '12 Mar · 10:18'),
      adminReceipt('YN-1048', '12 Mar · 10:41'),
    ],
  },
  'YN-1042': {
    quoteLines: [
      { label: 'You send', value: '¥2,000.00' },
      { label: 'Rate', value: '₦210 per ¥1' },
      { label: 'Naira before charge', value: '₦420,000.00' },
      { label: 'Charge rate', value: '₦1,500 per ₦100,000' },
      { label: 'Charge', value: '₦6,300.00' },
      { label: 'You receive', value: '₦413,700.00', emphasize: true },
    ],
    quoteNote: 'The charge is taken out of the naira paid to you.',
    narration: 'YN-1042',
    customerReference: 'ALI-992100',
    payInAccount: 'Alipay · yuanira.rmb · Yuanira RMB Desk',
    payoutAccount: 'GTBank · 0048219934 · Salary account · Adaeze Okonkwo',
    nameCheck: 'Matches KYC',
    payoutReference: 'GTB-883311',
    deskNote: 'Paid in one transfer.',
    handledBy: 'Tunde Adeyemi',
    complaintId: 'CMP-204',
    receipts: [customerReceipt('YN-1042', '11 Mar · 16:02')],
  },
  'YN-1036': {
    quoteLines: [
      { label: 'You send', value: '¥300.00' },
      { label: 'Rate', value: '₦210 per ¥1' },
      { label: 'Naira before charge', value: '₦63,000.00' },
      { label: 'Charge rate', value: '₦1,500 per ₦100,000' },
      { label: 'Charge', value: '₦945.00' },
      { label: 'You receive', value: '₦62,055.00', emphasize: true },
    ],
    quoteNote: 'The charge is taken out of the naira paid to you.',
    narration: 'YN-1036',
    customerReference: 'ALI-300100',
    payInAccount: 'Alipay · yuanira.rmb · Yuanira RMB Desk',
    payoutAccount: 'Access Bank · 0122003344 · Access · Emeka Nwosu',
    nameCheck: 'Matches KYC',
    payoutReference: '—',
    deskNote: '—',
    handledBy: 'Tunde Adeyemi',
    rejectionReason: 'The amount that arrived was ¥250, not ¥300.',
    receipts: [customerReceipt('YN-1036', '10 Mar · 14:20'), adminReceipt('YN-1036', '10 Mar · 15:05')],
  },
  'YN-1045': {
    quoteLines: [
      { label: 'You send', value: '¥8,400.00' },
      { label: 'Rate', value: '₦210 per ¥1' },
      { label: 'Naira before charge', value: '₦1,764,000.00' },
      { label: 'Charge rate', value: '₦1,500 per ₦100,000' },
      { label: 'Charge', value: '₦26,460.00' },
      { label: 'You receive', value: '₦1,737,540.00', emphasize: true },
    ],
    quoteNote: 'The charge is taken out of the naira paid to you.',
    narration: 'YN-1045',
    customerReference: 'ALI-840021',
    payInAccount: 'Alipay · yuanira.rmb · Yuanira RMB Desk',
    payoutAccount: 'Zenith · 2088110044 · Chinedu Eze',
    nameCheck: 'Matches KYC',
    payoutReference: 'ZEN-441902',
    deskNote: 'Paid after name match confirmed.',
    handledBy: 'Tunde Adeyemi',
    receipts: [customerReceipt('YN-1045', '09 Mar · 11:40')],
  },
}

function fallbackDetail(order: (typeof ordersSeed)[number]): OrderDetail {
  const isNairaOut = order.direction === 'Naira → RMB'
  return {
    id: order.id,
    status: order.status,
    customer: order.customer,
    direction: order.direction as OrderDetail['direction'],
    quoteLines: isNairaOut
      ? [
          { label: 'Total to transfer', value: order.transfer, emphasize: true },
          { label: 'You receive', value: order.payout, emphasize: true },
        ]
      : [
          { label: 'You send', value: order.transfer, emphasize: true },
          { label: 'You receive', value: order.payout, emphasize: true },
        ],
    quoteNote: isNairaOut
      ? 'The charge is added to the naira you transfer. The yuan you receive does not change.'
      : 'The charge is taken out of the naira paid to you.',
    narration: order.id,
    customerReference: '—',
    payInAccount: '—',
    payoutAccount: '—',
    nameCheck: 'Matches KYC',
    payoutReference: '—',
    deskNote: '—',
    handledBy: '—',
    complaintId: order.status === 'Complaint open' ? `CMP-${order.id.slice(-3)}` : undefined,
    rejectionReason:
      order.status === 'Rejected' ? 'Funds could not be verified against the locked quote.' : undefined,
    receipts:
      order.status === 'Not confirmed'
        ? []
        : [customerReceipt(order.id, 'Recent upload')],
  }
}

export function getOrderDetail(orderId: string): OrderDetail | undefined {
  const order = ordersSeed.find((item) => item.id === orderId)
  if (!order) return undefined

  const extra = detailsById[order.id]
  if (!extra) return fallbackDetail(order)

  return {
    id: order.id,
    status: order.status,
    customer: order.customer,
    direction: order.direction as OrderDetail['direction'],
    ...extra,
  }
}
