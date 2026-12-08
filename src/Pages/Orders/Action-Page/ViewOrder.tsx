import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router'
import { BackButton } from '../../auth/component/BackButton'
import { Badge } from '../../../components/ui/Badge'
import { getOrderDetail } from '../orderDetailsData'
import { orderStatusVariant } from '../orderTypes'
import type { OrderReceipt } from '../orderDetailTypes'
import { DeskActionPanel } from './components/DeskActionPanel'
import { OrderMetaCard } from './components/OrderMetaCard'
import { QuoteCard } from './components/QuoteCard'

export default function ViewOrder() {
  const { orderId = '' } = useParams()
  const detail = useMemo(() => getOrderDetail(orderId), [orderId])
  const [receipts, setReceipts] = useState<OrderReceipt[]>([])

  useEffect(() => {
    setReceipts(detail?.receipts ?? [])
  }, [detail])

  if (!detail) {
    return (
      <section className="grid gap-4">
        <BackButton />
        <div className="rounded-2xl border border-border bg-surface p-6 text-center">
          <h1 className="text-2xl font-bold text-primary">Order not found</h1>
          <p className="mt-2 text-sm text-text-muted">
            No desk order matches <span className="font-semibold text-text">{orderId}</span>.
          </p>
          <Link
            to="/orders"
            className="mt-4 inline-flex font-semibold text-primary underline underline-offset-2"
          >
            Back to orders
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="grid gap-4 sm:gap-5" aria-labelledby="view-order-title">
      <BackButton />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div className="grid gap-2">
          <h1
            id="view-order-title"
            className="text-3xl font-bold tracking-tight text-primary sm:text-4xl"
          >
            {detail.id}
          </h1>
          <Badge variant={orderStatusVariant[detail.status]} className="w-fit">
            {detail.status}
          </Badge>
        </div>

        {(detail.status === 'Not confirmed' ||
          detail.status === 'Completed' ||
          detail.status === 'Rejected' ||
          detail.status === 'Complaint open') && (
          <div className="lg:max-w-sm lg:pt-1">
            <DeskActionPanel detail={detail} />
          </div>
        )}
      </div>

      <div
        className={`grid gap-4 lg:items-start ${
          detail.status === 'Ready to check'
            ? 'lg:grid-cols-[minmax(0,1.35fr)_minmax(17rem,0.9fr)]'
            : 'lg:grid-cols-1'
        }`}
      >
        <div className="grid gap-4">
          <QuoteCard lines={detail.quoteLines} note={detail.quoteNote} />
          <OrderMetaCard detail={detail} receipts={receipts} />
        </div>

        {detail.status === 'Ready to check' && (
          <div className="lg:sticky lg:top-4">
            <DeskActionPanel
              detail={detail}
              onAdminUpload={(receipt) =>
                setReceipts((previous) => [
                  receipt,
                  ...previous.filter((item) => item.id !== receipt.id),
                ])
              }
            />
          </div>
        )}
      </div>
    </section>
  )
}
