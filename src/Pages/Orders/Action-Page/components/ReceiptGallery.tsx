import { useState } from 'react'
import { Eye, X } from 'lucide-react'
import { Badge } from '../../../../components/ui/Badge'
import { Button } from '../../../../components/ui/Button'
import type { OrderReceipt } from '../../orderDetailTypes'

type ReceiptGalleryProps = {
  receipts: OrderReceipt[]
}

export function ReceiptGallery({ receipts }: ReceiptGalleryProps) {
  const [active, setActive] = useState<OrderReceipt | null>(null)
  const customerReceipts = receipts.filter((item) => item.source === 'customer')
  const adminReceipts = receipts.filter((item) => item.source === 'admin')
  const ordered = [...customerReceipts, ...adminReceipts]

  if (ordered.length === 0) {
    return <p className="text-sm font-medium text-text-muted">No receipt attached</p>
  }

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2">
        {ordered.map((receipt) => {
          const isCustomer = receipt.source === 'customer'

          return (
            <article
              key={receipt.id}
              className="overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_0.35rem_1rem_rgb(16_63_54_/_4%)]"
            >
              <button
                type="button"
                className={`block w-full cursor-pointer p-3 text-left ${
                  isCustomer ? 'bg-secondary' : 'bg-warning-bg'
                }`}
                onClick={() => setActive(receipt)}
              >
                <img
                  src={receipt.previewUrl}
                  alt={`${receipt.source} receipt preview`}
                  className="aspect-[5/4] w-full rounded-xl border border-border/70 object-cover object-top shadow-sm"
                />
              </button>

              <div className="grid gap-3 p-3.5">
                <div className="min-w-0">
                  <div className="mb-1.5">
                    <Badge variant={isCustomer ? 'success' : 'warning'} className="capitalize">
                      {isCustomer ? 'Customer' : 'Admin'}
                    </Badge>
                  </div>
                  <p className="truncate text-sm font-semibold text-text" title={receipt.fileName}>
                    {receipt.fileName}
                  </p>
                  <p className="mt-0.5 text-xs text-text-muted">
                    {isCustomer ? 'Customer upload' : 'Admin upload'} · {receipt.uploadedAt}
                  </p>
                </div>

                <Button
                  variant="secondary"
                  size="compact"
                  className="w-full rounded-full px-3 py-2"
                  startIcon={<Eye />}
                  onClick={() => setActive(receipt)}
                >
                  View receipt
                </Button>
              </div>
            </article>
          )
        })}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-primary/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Receipt preview"
          onClick={() => setActive(null)}
        >
          <div
            className="relative max-h-[90dvh] w-full max-w-3xl overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
              <div className="min-w-0">
                <p className="truncate font-semibold text-text">{active.fileName}</p>
                <p className="text-xs text-text-muted">
                  {active.source === 'customer' ? 'Customer upload' : 'Admin upload'} · {active.uploadedAt}
                </p>
              </div>
              <Button
                variant="secondary"
                size="icon"
                className="rounded-full"
                aria-label="Close receipt preview"
                startIcon={<X />}
                onClick={() => setActive(null)}
              />
            </div>
            <div className="max-h-[calc(90dvh-4rem)] overflow-auto bg-surface-soft p-4">
              <img
                src={active.previewUrl}
                alt={active.fileName}
                className="mx-auto max-h-[70dvh] w-auto max-w-full rounded-xl border border-border bg-surface"
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
