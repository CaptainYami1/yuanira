import { useState } from 'react'
import { Button } from '../../../../components/ui/Button'
import { Panel } from '../../../../components/ui/Panel'
import type { CustomerDetail } from '../../customerDetailTypes'

type KycActionPanelProps = {
  detail: CustomerDetail
}

export function KycActionPanel({ detail }: KycActionPanelProps) {
  const [reason, setReason] = useState('')

  if (detail.kyc !== 'In review') return null

  return (
    <div className="grid gap-3">
      <Panel contentClassName="grid gap-3">
        <Button type="button" className="w-full min-h-11">
          Approve KYC
        </Button>
      </Panel>

      <Panel contentClassName="grid gap-3">
        <label className="grid gap-1 text-sm font-semibold text-text-muted">
          Reason if you need a new submission
          <textarea
            rows={4}
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            placeholder="Tell the customer what to fix"
            className="w-full rounded-xl border border-border bg-surface-soft px-3 py-2 text-base font-normal text-text outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          />
        </label>
        <Button
          type="button"
          className="w-full min-h-11 bg-danger-bg text-danger hover:bg-danger/15"
        >
          Ask them to resubmit
        </Button>
      </Panel>
    </div>
  )
}
