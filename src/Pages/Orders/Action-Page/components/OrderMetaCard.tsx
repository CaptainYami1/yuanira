import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Panel } from '../../../../components/ui/Panel'
import type { OrderDetail, OrderReceipt } from '../../orderDetailTypes'
import { ReceiptGallery } from './ReceiptGallery'

type OrderMetaCardProps = {
  detail: OrderDetail
  receipts: OrderReceipt[]
}

function MetaRow({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <div className="grid gap-1 border-t border-border py-3 first:border-t-0 first:pt-0 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-4">
      <dt className="text-sm text-text-muted">{label}</dt>
      <dd className="min-w-0 text-sm font-medium text-text">{children}</dd>
    </div>
  )
}

export function OrderMetaCard({ detail, receipts }: OrderMetaCardProps) {
  return (
    <Panel contentClassName="grid gap-0">
      <dl className="grid gap-0">
        <MetaRow label="Narration">{detail.narration}</MetaRow>
        <MetaRow label="Customer">
          <Link
            to="/customers"
            className="font-semibold text-primary underline-offset-2 transition-colors hover:text-[#185849] hover:underline"
          >
            {detail.customer}
          </Link>
        </MetaRow>
        <MetaRow label="Customer reference">{detail.customerReference}</MetaRow>
        <MetaRow label="Payment receipt">
          <ReceiptGallery receipts={receipts} />
        </MetaRow>
        <MetaRow label="They were told to pay">{detail.payInAccount}</MetaRow>
        <MetaRow label="Pay them at">{detail.payoutAccount}</MetaRow>
        <MetaRow label="Name check">
          <span
            className={
              detail.nameCheck.toLowerCase().includes('not')
                ? 'font-semibold text-danger'
                : 'font-semibold text-success'
            }
          >
            {detail.nameCheck}
          </span>
        </MetaRow>
        <MetaRow label="Payout reference">{detail.payoutReference}</MetaRow>
        <MetaRow label="Desk note">{detail.deskNote}</MetaRow>
        {detail.rejectionReason && (
          <MetaRow label="Rejection reason">
            <span className="text-danger">{detail.rejectionReason}</span>
          </MetaRow>
        )}
        <MetaRow label="Handled by">{detail.handledBy}</MetaRow>
      </dl>
    </Panel>
  )
}
