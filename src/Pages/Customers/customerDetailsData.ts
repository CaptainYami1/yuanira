import type { CustomerDetail, CustomerDocument } from './customerDetailTypes'
import { customersSeed } from './customersData'

const idPreview = (name: string, idLabel: string) => {
  const safe = encodeURIComponent(name)
  const label = encodeURIComponent(idLabel)
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='720' height='480' viewBox='0 0 720 480'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop stop-color='%23103f36'/%3E%3Cstop offset='1' stop-color='%23216351'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='720' height='480' rx='28' fill='url(%23g)'/%3E%3Crect x='28' y='28' width='664' height='424' rx='20' fill='%23f6f3ec' fill-opacity='0.12' stroke='%238fc8aa' stroke-width='2'/%3E%3Ccircle cx='140' cy='180' r='58' fill='%238fc8aa'/%3E%3Ctext x='140' y='188' text-anchor='middle' font-family='Segoe UI,Arial' font-size='28' font-weight='700' fill='%23103f36'%3EID%3C/text%3E%3Ctext x='240' y='160' font-family='Segoe UI,Arial' font-size='28' font-weight='700' fill='%23f6f3ec'%3E${safe}%3C/text%3E%3Ctext x='240' y='205' font-family='Segoe UI,Arial' font-size='18' fill='%238fc8aa'%3E${label}%3C/text%3E%3Crect x='240' y='250' width='360' height='14' rx='7' fill='%238fc8aa' fill-opacity='0.45'/%3E%3Crect x='240' y='286' width='280' height='14' rx='7' fill='%238fc8aa' fill-opacity='0.3'/%3E%3Crect x='240' y='322' width='320' height='14' rx='7' fill='%238fc8aa' fill-opacity='0.25'/%3E%3C/svg%3E`
}

const selfiePreview = (name: string) => {
  const safe = encodeURIComponent(name.split(' ')[0] ?? 'Selfie')
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='560' height='700' viewBox='0 0 560 700'%3E%3Crect width='560' height='700' rx='32' fill='%23eaf4ee'/%3E%3Ccircle cx='280' cy='250' r='110' fill='%238fc8aa'/%3E%3Cpath d='M120 620c30-120 100-180 160-180s130 60 160 180' fill='%23103f36' fill-opacity='0.85'/%3E%3Ctext x='280' y='660' text-anchor='middle' font-family='Segoe UI,Arial' font-size='22' font-weight='600' fill='%23103f36'%3E${safe} live photo%3C/text%3E%3C/svg%3E`
}

const docs = (id: string, name: string, idFile: string, selfieFile: string, idLabel: string): CustomerDocument[] => [
  {
    id: `${id}-id`,
    kind: 'id',
    label: 'ID upload',
    fileName: idFile,
    previewUrl: idPreview(name, idLabel),
  },
  {
    id: `${id}-selfie`,
    kind: 'selfie',
    label: 'Live picture',
    fileName: selfieFile,
    previewUrl: selfiePreview(name),
  },
]

const detailsById: Record<string, Omit<CustomerDetail, 'id' | 'name' | 'email' | 'phone' | 'city' | 'kyc'>> = {
  'cus-adaeze': {
    dateOfBirth: '1996-04-12',
    address: '14 Bourdillon Road, Ikoyi, Lagos',
    idType: 'NIN slip',
    idNumber: '22104577831',
    submittedAt: '30 Nov, 19:34',
    reviewedAt: '30 Nov, 23:34',
    documents: docs('cus-adaeze', 'Adaeze Okonkwo', 'adaeze-nin.jpg', 'adaeze-selfie.jpg', 'NIN slip'),
    savedAccounts: [
      { primary: 'GTBank · 0048219934', secondary: 'Salary account · Adaeze Okonkwo' },
      { primary: 'Alipay · ada.yuanira', secondary: 'Alipay · Ada Okonkwo' },
    ],
    orders: [
      { id: 'YN-1048', status: 'Ready to check', direction: 'Naira → RMB' },
      { id: 'YN-1042', status: 'Complaint open', direction: 'Naira → RMB' },
      { id: 'YN-1039', status: 'Completed', direction: 'RMB → Naira' },
      { id: 'YN-1051', status: 'Not confirmed', direction: 'Naira → RMB' },
    ],
    complaints: [
      { id: 'CMP-204', status: 'open', orderId: 'YN-1042' },
      { id: 'CMP-198', status: 'closed', orderId: 'YN-1039' },
    ],
  },
  'cus-chinedu': {
    dateOfBirth: '1998-01-28',
    address: '3 Gana Street, Maitama, Abuja',
    idType: 'NIN slip',
    idNumber: '99887766554',
    submittedAt: '4 Dec, 10:34',
    reviewedAt: '—',
    documents: docs('cus-chinedu', 'Chinedu Eze', 'chinedu-nin.jpg', 'chinedu-selfie.jpg', 'NIN slip'),
    savedAccounts: [],
    orders: [],
    complaints: [],
  },
  'cus-fatima': {
    dateOfBirth: '1994-09-09',
    address: '21 France Road, Kano',
    idType: "Driver's licence",
    idNumber: '55661002991',
    submittedAt: '3 Dec, 07:34',
    reviewedAt: '3 Dec, 11:34',
    resubmitReason: 'The selfie is too dark to match the ID. Submit a clearer photo.',
    documents: docs('cus-fatima', 'Fatima Bello', 'fatima-licence.jpg', 'fatima-selfie.jpg', "Driver's licence"),
    savedAccounts: [],
    orders: [],
    complaints: [],
  },
}

function fallbackDetail(customer: (typeof customersSeed)[number]): CustomerDetail {
  return {
    id: customer.id,
    name: customer.name,
    email: customer.email,
    phone: customer.phone,
    city: customer.city,
    kyc: customer.kyc,
    dateOfBirth: '1995-01-01',
    address: `${customer.city}, Nigeria`,
    idType: 'NIN slip',
    idNumber: '00000000000',
    submittedAt: '1 Dec, 09:00',
    reviewedAt: customer.kyc === 'In review' ? '—' : '1 Dec, 12:00',
    resubmitReason:
      customer.kyc === 'Resubmit' ? 'Please resubmit a clearer ID and live picture.' : undefined,
    documents: docs(
      customer.id,
      customer.name,
      `${customer.id}-id.jpg`,
      `${customer.id}-selfie.jpg`,
      'NIN slip',
    ),
    savedAccounts: [],
    orders: [],
    complaints: [],
  }
}

export function getCustomerDetail(customerId: string): CustomerDetail | undefined {
  const customer = customersSeed.find((item) => item.id === customerId)
  if (!customer) return undefined

  const extra = detailsById[customer.id]
  if (!extra) return fallbackDetail(customer)

  return {
    id: customer.id,
    name: customer.name,
    email: customer.email,
    phone: customer.phone,
    city: customer.city,
    kyc: customer.kyc,
    ...extra,
  }
}
