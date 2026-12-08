import { useMemo, type ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { BackButton } from '../../auth/component/BackButton'
import { Badge } from '../../../components/ui/Badge'
import { Panel } from '../../../components/ui/Panel'
import { orderStatusVariant } from '../../Orders/orderTypes'
import { getCustomerDetail } from '../customerDetailsData'
import { kycStatusVariant } from '../customerTypes'
import { CustomerDocuments } from './components/CustomerDocuments'
import { KycActionPanel } from './components/KycActionPanel'

function MetaRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 border-t border-border py-3 first:border-t-0 first:pt-0 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-4">
      <dt className="text-sm text-text-muted">{label}</dt>
      <dd className="min-w-0 text-sm font-medium text-text">{children}</dd>
    </div>
  )
}

export default function ViewCustomer() {
  const { customerId = '' } = useParams()
  const detail = useMemo(() => getCustomerDetail(customerId), [customerId])

  if (!detail) {
    return (
      <section className="grid gap-4">
        <BackButton />
        <div className="rounded-2xl border border-border bg-surface p-6 text-center">
          <h1 className="text-2xl font-bold text-primary">Customer not found</h1>
          <p className="mt-2 text-sm text-text-muted">
            No customer matches <span className="font-semibold text-text">{customerId}</span>.
          </p>
          <Link
            to="/customers"
            className="mt-4 inline-flex font-semibold text-primary underline underline-offset-2"
          >
            Back to customers
          </Link>
        </div>
      </section>
    )
  }

  const showSideRail = detail.kyc === 'In review' || detail.orders.length > 0 || detail.complaints.length > 0

  return (
    <section className="grid gap-4 sm:gap-5" aria-labelledby="view-customer-title">
      <BackButton />

      <div className="grid gap-2">
        <h1
          id="view-customer-title"
          className="text-3xl font-bold tracking-tight text-primary sm:text-4xl"
        >
          {detail.name}
        </h1>
        <Badge variant={kycStatusVariant[detail.kyc]} className="w-fit">
          {detail.kyc}
        </Badge>
        {detail.kyc === 'Resubmit' && detail.resubmitReason && (
          <p className="mt-1 rounded-xl border border-warning/20 bg-warning-bg px-4 py-3 text-sm text-warning">
            {detail.resubmitReason}
          </p>
        )}
      </div>

      <div
        className={`grid gap-4 lg:items-start ${
          showSideRail ? 'lg:grid-cols-[minmax(0,1.35fr)_minmax(16rem,0.85fr)]' : ''
        }`}
      >
        <div className="grid gap-4">
          <Panel contentClassName="grid gap-0">
            <dl className="grid gap-0">
              <MetaRow label="Phone">{detail.phone}</MetaRow>
              <MetaRow label="Email">{detail.email}</MetaRow>
              <MetaRow label="Date of birth">{detail.dateOfBirth}</MetaRow>
              <MetaRow label="Address">{detail.address}</MetaRow>
              <MetaRow label="ID">
                {detail.idType} · {detail.idNumber}
              </MetaRow>
              <MetaRow label="KYC files">
                <div className="mt-1">
                  <CustomerDocuments documents={detail.documents} />
                </div>
              </MetaRow>
              <MetaRow label="Submitted">{detail.submittedAt}</MetaRow>
              <MetaRow label="Reviewed">{detail.reviewedAt}</MetaRow>
            </dl>
          </Panel>

          {detail.savedAccounts.length > 0 && (
            <Panel title="Saved accounts" titleId="saved-accounts-title" contentClassName="grid gap-3">
              {detail.savedAccounts.map((account) => (
                <article
                  key={account.primary}
                  className="rounded-xl border border-border bg-surface-soft px-4 py-3"
                >
                  <p className="text-sm font-semibold text-text">{account.primary}</p>
                  <p className="mt-1 text-xs text-text-muted">{account.secondary}</p>
                </article>
              ))}
            </Panel>
          )}
        </div>

        {showSideRail && (
          <div className="grid gap-4 lg:sticky lg:top-4">
            <KycActionPanel detail={detail} />

            {detail.orders.length > 0 && (
              <Panel title="Orders" titleId="customer-orders-title" contentClassName="grid gap-2">
                {detail.orders.map((order) => (
                  <Link
                    key={order.id}
                    to={`/orders/${order.id}`}
                    className="rounded-xl border border-border bg-surface-soft px-3 py-3 transition-colors hover:bg-secondary"
                  >
                    <p className="text-sm font-semibold text-primary">{order.id}</p>
                    <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-text-muted">
                      <Badge variant={orderStatusVariant[order.status]}>{order.status}</Badge>
                      <span>{order.direction}</span>
                    </p>
                  </Link>
                ))}
              </Panel>
            )}

            {detail.complaints.length > 0 && (
              <Panel title="Complaints" titleId="customer-complaints-title" contentClassName="grid gap-2">
                {detail.complaints.map((complaint) => (
                  <Link
                    key={complaint.id}
                    to="/complaints"
                    className="rounded-xl border border-border bg-surface-soft px-3 py-3 transition-colors hover:bg-secondary"
                  >
                    <p className="text-sm font-semibold text-primary">{complaint.id}</p>
                    <p className="mt-1 text-xs text-text-muted">
                      {complaint.status} · {complaint.orderId}
                    </p>
                  </Link>
                ))}
              </Panel>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
