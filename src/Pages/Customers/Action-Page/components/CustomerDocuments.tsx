import { useState } from 'react'
import { Eye, IdCard, ScanFace, X } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import type { CustomerDocument } from '../../customerDetailTypes'

type CustomerDocumentsProps = {
  documents: CustomerDocument[]
}

export function CustomerDocuments({ documents }: CustomerDocumentsProps) {
  const [active, setActive] = useState<CustomerDocument | null>(null)

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2">
        {documents.map((document) => {
          const Icon = document.kind === 'id' ? IdCard : ScanFace

          return (
            <article
              key={document.id}
              className="overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_0.35rem_1rem_rgb(16_63_54_/_4%)]"
            >
              <button
                type="button"
                className="block w-full cursor-pointer bg-surface-soft p-3 text-left"
                onClick={() => setActive(document)}
              >
                <img
                  src={document.previewUrl}
                  alt={document.label}
                  className={`w-full rounded-xl border border-border object-cover shadow-sm ${
                    document.kind === 'selfie' ? 'aspect-[4/5]' : 'aspect-[3/2]'
                  }`}
                />
              </button>
              <div className="grid gap-3 p-3.5">
                <div className="flex items-start gap-2">
                  <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-secondary text-primary">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-text">{document.label}</p>
                    <p className="truncate text-xs text-text-muted" title={document.fileName}>
                      {document.fileName}
                    </p>
                  </div>
                </div>
                <Button
                  variant="secondary"
                  size="compact"
                  className="w-full rounded-full px-3 py-2"
                  startIcon={<Eye />}
                  onClick={() => setActive(document)}
                >
                  View {document.kind === 'id' ? 'ID' : 'live picture'}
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
          aria-label={active.label}
          onClick={() => setActive(null)}
        >
          <div
            className="relative max-h-[90dvh] w-full max-w-3xl overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
              <div className="min-w-0">
                <p className="truncate font-semibold text-text">{active.label}</p>
                <p className="truncate text-xs text-text-muted">{active.fileName}</p>
              </div>
              <Button
                variant="secondary"
                size="icon"
                className="rounded-full"
                aria-label="Close document preview"
                startIcon={<X />}
                onClick={() => setActive(null)}
              />
            </div>
            <div className="max-h-[calc(90dvh-4rem)] overflow-auto bg-surface-soft p-4">
              <img
                src={active.previewUrl}
                alt={active.label}
                className="mx-auto max-h-[70dvh] w-auto max-w-full rounded-xl border border-border bg-surface"
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
