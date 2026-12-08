import { useId, useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { PageHeader } from '../../components/ui/PageHeader'
import { Panel } from '../../components/ui/Panel'

type RmbAccount = {
  id: string
  channel: string
  accountName: string
  accountId: string
}

type NairaAccount = {
  id: string
  bank: string
  accountName: string
  accountNumber: string
}

const initialRmb: RmbAccount[] = [
  {
    id: 'rmb-1',
    channel: 'Alipay',
    accountName: 'Yuanira RMB Desk',
    accountId: 'yuanira.rmb',
  },
]

const initialNaira: NairaAccount[] = [
  {
    id: 'ngn-1',
    bank: 'GTBank',
    accountName: 'Yuanira Collections Ltd',
    accountNumber: '0123456789',
  },
]

const emptyRmb = { channel: '', accountName: '', accountId: '' }
const emptyNaira = { bank: '', accountName: '', accountNumber: '' }

export default function ReceivingAccounts() {
  const [rmbAccounts, setRmbAccounts] = useState<RmbAccount[]>(initialRmb)
  const [nairaAccounts, setNairaAccounts] = useState<NairaAccount[]>(initialNaira)
  const [rmbDraft, setRmbDraft] = useState(emptyRmb)
  const [nairaDraft, setNairaDraft] = useState(emptyNaira)
  const [notice, setNotice] = useState('')
  const rmbFormId = useId()
  const nairaFormId = useId()

  return (
    <section className="grid gap-4 sm:gap-5" aria-labelledby="receiving-accounts-title">
      <PageHeader
        titleId="receiving-accounts-title"
        title="Receiving accounts"
        description="Customers pay these accounts. An order locks the account that was saved at the moment it was created."
      />

      <Panel className="max-w-2xl" contentClassName="grid gap-6">
        <p className="rounded-lg border border-border bg-surface-soft px-3 py-1.5 text-xs empty:sr-only" role="status">
          {notice}
        </p>

        <section className="grid gap-3" aria-labelledby={`${rmbFormId}-heading`}>
          <div className="flex items-center justify-between gap-3">
            <h2 id={`${rmbFormId}-heading`} className="text-base font-bold text-primary">
              RMB
            </h2>
            <span className="text-xs font-semibold text-text-muted">
              {rmbAccounts.length} saved
            </span>
          </div>

          {rmbAccounts.length === 0 ? (
            <p className="rounded-xl border border-dashed border-border bg-surface-soft px-4 py-6 text-center text-sm text-text-muted">
              No RMB accounts yet.
            </p>
          ) : (
            <ul className="grid gap-2">
              {rmbAccounts.map((account) => (
                <li
                  key={account.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-border bg-surface-soft px-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-text">
                      {account.channel} · {account.accountId}
                    </p>
                    <p className="mt-1 text-xs text-text-muted">{account.accountName}</p>
                  </div>
                  <Button
                    variant="secondary"
                    size="icon"
                    className="shrink-0 rounded-full text-danger hover:bg-danger-bg"
                    aria-label={`Remove ${account.accountId}`}
                    startIcon={<Trash2 />}
                    onClick={() => {
                      setRmbAccounts((previous) => previous.filter((item) => item.id !== account.id))
                      setNotice('RMB account removed.')
                    }}
                  />
                </li>
              ))}
            </ul>
          )}

          <form
            className="grid gap-3 rounded-xl border border-border bg-surface p-4"
            onSubmit={(event) => {
              event.preventDefault()
              if (!rmbDraft.channel.trim() || !rmbDraft.accountName.trim() || !rmbDraft.accountId.trim()) {
                setNotice('Fill all RMB fields before adding.')
                return
              }
              setRmbAccounts((previous) => [
                ...previous,
                {
                  id: `rmb-${Date.now()}`,
                  channel: rmbDraft.channel.trim(),
                  accountName: rmbDraft.accountName.trim(),
                  accountId: rmbDraft.accountId.trim(),
                },
              ])
              setRmbDraft(emptyRmb)
              setNotice('RMB account added.')
            }}
          >
            <p className="text-sm font-semibold text-text">Add RMB account</p>
            <Input
              label="Channel"
              value={rmbDraft.channel}
              onChange={(event) => setRmbDraft((previous) => ({ ...previous, channel: event.target.value }))}
              placeholder="Alipay"
              className="h-11 rounded-xl"
              required
            />
            <Input
              label="Account name"
              value={rmbDraft.accountName}
              onChange={(event) =>
                setRmbDraft((previous) => ({ ...previous, accountName: event.target.value }))
              }
              placeholder="Yuanira RMB Desk"
              className="h-11 rounded-xl"
              required
            />
            <Input
              label="Account ID"
              value={rmbDraft.accountId}
              onChange={(event) =>
                setRmbDraft((previous) => ({ ...previous, accountId: event.target.value }))
              }
              placeholder="yuanira.rmb"
              className="h-11 rounded-xl"
              required
            />
            <Button type="submit" variant="secondary" className="w-full rounded-xl" startIcon={<Plus />}>
              Add RMB account
            </Button>
          </form>
        </section>

        <section className="grid gap-3 border-t border-border pt-6" aria-labelledby={`${nairaFormId}-heading`}>
          <div className="flex items-center justify-between gap-3">
            <h2 id={`${nairaFormId}-heading`} className="text-base font-bold text-primary">
              Naira
            </h2>
            <span className="text-xs font-semibold text-text-muted">
              {nairaAccounts.length} saved
            </span>
          </div>

          {nairaAccounts.length === 0 ? (
            <p className="rounded-xl border border-dashed border-border bg-surface-soft px-4 py-6 text-center text-sm text-text-muted">
              No Naira accounts yet.
            </p>
          ) : (
            <ul className="grid gap-2">
              {nairaAccounts.map((account) => (
                <li
                  key={account.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-border bg-surface-soft px-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-text">
                      {account.bank} · {account.accountNumber}
                    </p>
                    <p className="mt-1 text-xs text-text-muted">{account.accountName}</p>
                  </div>
                  <Button
                    variant="secondary"
                    size="icon"
                    className="shrink-0 rounded-full text-danger hover:bg-danger-bg"
                    aria-label={`Remove ${account.accountNumber}`}
                    startIcon={<Trash2 />}
                    onClick={() => {
                      setNairaAccounts((previous) => previous.filter((item) => item.id !== account.id))
                      setNotice('Naira account removed.')
                    }}
                  />
                </li>
              ))}
            </ul>
          )}

          <form
            className="grid gap-3 rounded-xl border border-border bg-surface p-4"
            onSubmit={(event) => {
              event.preventDefault()
              if (
                !nairaDraft.bank.trim() ||
                !nairaDraft.accountName.trim() ||
                !nairaDraft.accountNumber.trim()
              ) {
                setNotice('Fill all Naira fields before adding.')
                return
              }
              setNairaAccounts((previous) => [
                ...previous,
                {
                  id: `ngn-${Date.now()}`,
                  bank: nairaDraft.bank.trim(),
                  accountName: nairaDraft.accountName.trim(),
                  accountNumber: nairaDraft.accountNumber.trim(),
                },
              ])
              setNairaDraft(emptyNaira)
              setNotice('Naira account added.')
            }}
          >
            <p className="text-sm font-semibold text-text">Add Naira account</p>
            <Input
              label="Bank"
              value={nairaDraft.bank}
              onChange={(event) => setNairaDraft((previous) => ({ ...previous, bank: event.target.value }))}
              placeholder="GTBank"
              className="h-11 rounded-xl"
              required
            />
            <Input
              label="Account name"
              value={nairaDraft.accountName}
              onChange={(event) =>
                setNairaDraft((previous) => ({ ...previous, accountName: event.target.value }))
              }
              placeholder="Yuanira Collections Ltd"
              className="h-11 rounded-xl"
              required
            />
            <Input
              label="Account number"
              value={nairaDraft.accountNumber}
              onChange={(event) =>
                setNairaDraft((previous) => ({ ...previous, accountNumber: event.target.value }))
              }
              placeholder="0123456789"
              className="h-11 rounded-xl"
              required
            />
            <Button type="submit" variant="secondary" className="w-full rounded-xl" startIcon={<Plus />}>
              Add Naira account
            </Button>
          </form>
        </section>

        <Button
          type="button"
          className="w-full min-h-11"
          onClick={() =>
            setNotice(
              `Saved ${rmbAccounts.length} RMB and ${nairaAccounts.length} Naira receiving account${
                nairaAccounts.length === 1 ? '' : 's'
              }.`,
            )
          }
        >
          Save receiving accounts
        </Button>
      </Panel>
    </section>
  )
}
