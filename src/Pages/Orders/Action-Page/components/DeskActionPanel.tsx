import { useId, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { Upload } from 'lucide-react'
import { Button } from '../../../../components/ui/Button'
import { Input } from '../../../../components/ui/Input'
import { Panel } from '../../../../components/ui/Panel'
import type { OrderDetail, OrderReceipt } from '../../orderDetailTypes'

type DeskActionPanelProps = {
  detail: OrderDetail
  onAdminUpload?: (receipt: OrderReceipt) => void
}

export function DeskActionPanel({ detail, onAdminUpload }: DeskActionPanelProps) {
  const navigate = useNavigate()
  const inputId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const [payoutReference, setPayoutReference] = useState('')
  const [customerNote, setCustomerNote] = useState('')
  const [missingFundsNote, setMissingFundsNote] = useState('')

  if (detail.status === 'Not confirmed') {
    return (
      <aside className="rounded-2xl border border-info/20 bg-info-bg px-4 py-3 text-sm text-info shadow-[0_0.5rem_1.5rem_rgb(16_63_54_/_4%)]">
        Waiting for the customer to submit their payment receipt.
      </aside>
    )
  }

  if (detail.status === 'Complaint open') {
    return (
      <aside className="grid gap-3">
        <p className="text-sm text-text-muted">
          Complaint {detail.complaintId ?? 'CMP-—'} is open.
        </p>
        <Button className="w-full" onClick={() => navigate('/complaints')}>
          Open the complaint
        </Button>
      </aside>
    )
  }

  if (detail.status === 'Completed' || detail.status === 'Rejected') {
    return <aside className="text-sm text-text-muted">No desk action on this status.</aside>
  }

  return (
    <Panel
      title="Desk verification"
      titleId="desk-verification-title"
      className="bg-surface-soft"
      contentClassName="grid gap-4"
    >
      <label className="grid gap-1 text-sm font-semibold">
        Comment to customer
        <textarea
          rows={4}
          value={customerNote}
          onChange={(event) => setCustomerNote(event.target.value)}
          placeholder="Write a note the customer will see"
          className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-base font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        />
      </label>

      <div className="grid gap-2 rounded-xl border border-border bg-surface p-3">
        <p className="text-sm font-semibold text-text">Payout receipt</p>
        <p className="text-xs text-text-muted">
          Attach the desk payout proof before marking this order paid out.
        </p>
        <input
          ref={inputRef}
          id={inputId}
          type="file"
          accept="image/*,.pdf"
          className="sr-only"
          onChange={(event) => {
            const file = event.target.files?.[0]
            if (!file || !onAdminUpload) return
            onAdminUpload({
              id: `admin-${Date.now()}`,
              source: 'admin',
              fileName: file.name,
              uploadedAt: 'Just now',
              previewUrl: URL.createObjectURL(file),
            })
            event.target.value = ''
          }}
        />
        <Button
          variant="secondary"
          className="w-full rounded-xl"
          startIcon={<Upload />}
          onClick={() => inputRef.current?.click()}
        >
          Upload admin receipt
        </Button>
      </div>

      <Input
        label="Payout reference"
        variant="filled"
        className="h-11 rounded-xl"
        placeholder="Bank session or Alipay number"
        value={payoutReference}
        onChange={(event) => setPayoutReference(event.target.value)}
      />

      <Button type="button" className="w-full min-h-11">
        Mark paid out
      </Button>

      <div className="grid gap-2 border-t border-border pt-4">
        <label className="grid gap-1 text-sm font-semibold text-danger">
          If the money is not there
          <textarea
            rows={3}
            value={missingFundsNote}
            onChange={(event) => setMissingFundsNote(event.target.value)}
            placeholder="Describe what you checked"
            className="w-full rounded-xl border border-danger/30 bg-danger-bg/40 px-3 py-2 text-base font-normal text-text outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-danger"
          />
        </label>
        <Button
          type="button"
          className="w-full min-h-11 bg-danger-bg text-danger hover:bg-danger/15"
        >
          Funds not found
        </Button>
      </div>
    </Panel>
  )
}
