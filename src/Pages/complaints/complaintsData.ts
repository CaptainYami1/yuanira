import type { Complaint } from './complaintTypes'

export const complaintsSeed: Complaint[] = [
  {
    id: 'CMP-204',
    customer: 'Adaeze Okonkwo',
    customerId: 'cus-adaeze',
    orderId: 'YN-1042',
    reason: 'I have not received it',
    status: 'Open',
    when: '4 Dec, 08:34',
  },
  {
    id: 'CMP-201',
    customer: 'Amaka Obi',
    customerId: 'cus-amaka',
    orderId: 'YN-1024',
    reason: 'Wrong payout amount credited',
    status: 'Open',
    when: '3 Dec, 16:12',
  },
  {
    id: 'CMP-198',
    customer: 'Adaeze Okonkwo',
    customerId: 'cus-adaeze',
    orderId: 'YN-1039',
    reason: 'Delay on naira payout',
    status: 'Closed',
    when: '28 Nov, 14:05',
  },
  {
    id: 'CMP-190',
    customer: 'Emeka Nwosu',
    customerId: 'cus-emeka',
    orderId: 'YN-1051',
    reason: 'Receipt rejected without reason',
    status: 'Closed',
    when: '26 Nov, 11:40',
  },
  {
    id: 'CMP-185',
    customer: 'Zainab Musa',
    customerId: 'cus-amaka',
    orderId: 'YN-1006',
    reason: 'Transfer not reflected after 2 hours',
    status: 'Open',
    when: '5 Dec, 09:18',
  },
]

export const openComplaintsCount = complaintsSeed.filter(
  (complaint) => complaint.status === 'Open',
).length
