import { useState, type ChangeEvent } from 'react'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { PageHeader } from '../../components/ui/PageHeader'
import { Panel } from '../../components/ui/Panel'

type RateCard = {
  payPerYen: string
  collectPerYen: string
  charge: string
  perNaira: string
}

const initialRates: RateCard = {
  payPerYen: '210',
  collectPerYen: '222',
  charge: '1500',
  perNaira: '100000',
}

export default function Rates() {
  const [rates, setRates] = useState<RateCard>(initialRates)
  const [notice, setNotice] = useState('')

  const updateField = (field: keyof RateCard) => (event: ChangeEvent<HTMLInputElement>) => {
    setRates((previous) => ({ ...previous, [field]: event.target.value }))
    setNotice('')
  }

  return (
    <section className="grid gap-4 sm:gap-5" aria-labelledby="rates-title">
      <PageHeader titleId="rates-title" title="Rates & charges" />

      <Panel
        className="max-w-xl"
        contentClassName="grid gap-4"
      >
        <p className="text-sm text-text-muted">
          New orders use this card. Orders already opened keep the quote they locked.
        </p>

        <p className="rounded-lg border border-border bg-surface-soft px-3 py-1.5 text-xs empty:sr-only" role="status">
          {notice}
        </p>

        <form
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault()
            setNotice('Rate card saved for new orders. Existing locked quotes were not changed.')
          }}
        >
          <Input
            label="Naira we pay per ¥1 when the customer sends RMB"
            type="number"
            inputMode="decimal"
            min={0}
            step={1}
            value={rates.payPerYen}
            onChange={updateField('payPerYen')}
            className="h-11 rounded-xl"
            required
          />
          <Input
            label="Naira we collect per ¥1 when the customer sends naira"
            type="number"
            inputMode="decimal"
            min={0}
            step={1}
            value={rates.collectPerYen}
            onChange={updateField('collectPerYen')}
            className="h-11 rounded-xl"
            required
          />
          <Input
            label="Charge in naira"
            type="number"
            inputMode="decimal"
            min={0}
            step={1}
            value={rates.charge}
            onChange={updateField('charge')}
            className="h-11 rounded-xl"
            required
          />
          <Input
            label="Per this much naira"
            type="number"
            inputMode="decimal"
            min={0}
            step={1}
            value={rates.perNaira}
            onChange={updateField('perNaira')}
            className="h-11 rounded-xl"
            required
          />

          <Button type="submit" className="mt-1 w-full min-h-11">
            Save rate card
          </Button>
        </form>
      </Panel>

      <p className="text-xs text-text-muted">Manual exchange prototype · no real funds move</p>
    </section>
  )
}
