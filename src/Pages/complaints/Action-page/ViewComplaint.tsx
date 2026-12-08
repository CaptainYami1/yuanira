import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { Eye, Paperclip, Send, Upload, X } from 'lucide-react'
import { BackButton } from '../../auth/component/BackButton'
import { Badge } from '../../../components/ui/Badge'
import { Button } from '../../../components/ui/Button'
import { Input } from '../../../components/ui/Input'
import { Panel } from '../../../components/ui/Panel'
import { getComplaintDetail } from '../complaintDetailsData'
import type { ComplaintMessage, ComplaintProof } from '../complaintDetailTypes'
import { complaintStatusVariant } from '../complaintTypes'

function MetaRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 border-t border-border py-3 first:border-t-0 first:pt-0 sm:grid-cols-[10.5rem_minmax(0,1fr)] sm:gap-4">
      <dt className="text-sm text-text-muted">{label}</dt>
      <dd className="min-w-0 text-sm font-medium text-text">{children}</dd>
    </div>
  )
}

export default function ViewComplaint() {
  const { complaintId = '' } = useParams()
  const detail = useMemo(() => getComplaintDetail(complaintId), [complaintId])
  const proofInputId = useId()
  const messageProofInputId = useId()
  const proofInputRef = useRef<HTMLInputElement>(null)
  const messageProofInputRef = useRef<HTMLInputElement>(null)

  const [messages, setMessages] = useState<ComplaintMessage[]>([])
  const [proofs, setProofs] = useState<ComplaintProof[]>([])
  const [draft, setDraft] = useState('')
  const [draftProof, setDraftProof] = useState<ComplaintProof | null>(null)
  const [payoutReference, setPayoutReference] = useState('')
  const [payoutReply, setPayoutReply] = useState('')
  const [standByReply, setStandByReply] = useState('')
  const [notice, setNotice] = useState('')
  const [activeProof, setActiveProof] = useState<ComplaintProof | null>(null)

  useEffect(() => {
    setMessages(detail?.messages ?? [])
    setProofs(detail?.proofs ?? [])
    setDraft('')
    setDraftProof(null)
    setPayoutReference('')
    setPayoutReply('')
    setStandByReply('')
    setNotice('')
  }, [detail])

  if (!detail) {
    return (
      <section className="grid gap-4">
        <BackButton />
        <div className="rounded-2xl border border-border bg-surface p-6 text-center">
          <h1 className="text-2xl font-bold text-primary">Complaint not found</h1>
          <p className="mt-2 text-sm text-text-muted">
            No complaint matches <span className="font-semibold text-text">{complaintId}</span>.
          </p>
          <Link
            to="/complaints"
            className="mt-4 inline-flex font-semibold text-primary underline underline-offset-2"
          >
            Back to complaints
          </Link>
        </div>
      </section>
    )
  }

  const canAct = detail.status === 'Open'

  const sendMessage = () => {
    const body = draft.trim()
    if (!body && !draftProof) return

    const attachedProof = draftProof ?? undefined
    setMessages((previous) => [
      ...previous,
      {
        id: `admin-${Date.now()}`,
        from: 'admin',
        body: body || 'Shared a proof attachment.',
        at: 'Just now',
        proof: attachedProof,
      },
    ])
    if (attachedProof) {
      setProofs((previous) => [attachedProof, ...previous.filter((item) => item.id !== attachedProof.id)])
    }
    setDraft('')
    setDraftProof(null)
    setNotice(
      attachedProof
        ? 'Message and proof sent to the customer. Complaint stays open.'
        : 'Message sent to the customer. Complaint stays open.',
    )
  }

  return (
    <section className="grid gap-4 sm:gap-5" aria-labelledby="view-complaint-title">
      <BackButton />

      <div className="grid gap-2">
        <h1
          id="view-complaint-title"
          className="text-3xl font-bold tracking-tight text-primary sm:text-4xl"
        >
          {detail.id}
        </h1>
        <Badge variant={complaintStatusVariant[detail.status]} className="w-fit">
          {detail.status}
        </Badge>
        {notice && (
          <p className="rounded-xl border border-success/20 bg-success-bg px-3 py-2 text-sm text-success" role="status">
            {notice}
          </p>
        )}
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(17rem,0.9fr)] lg:items-start">
        <div className="grid gap-4">
          <Panel title="Conversation" titleId="complaint-conversation" contentClassName="grid gap-3">
            <div className="grid gap-3">
              {messages.map((message) => (
                <article
                  key={message.id}
                  className={`rounded-xl border px-4 py-3 ${
                    message.from === 'admin'
                      ? 'border-primary/15 bg-secondary'
                      : 'border-border bg-surface-soft'
                  }`}
                >
                  <p className="text-xs font-semibold tracking-wide text-text-muted uppercase">
                    {message.from === 'admin' ? 'Desk' : 'Customer'} · {message.at}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-text">{message.body}</p>
                  {message.proof && (
                    <button
                      type="button"
                      className="mt-3 block w-full max-w-xs cursor-pointer overflow-hidden rounded-xl border border-border bg-surface text-left"
                      onClick={() => setActiveProof(message.proof!)}
                    >
                      <img
                        src={message.proof.previewUrl}
                        alt={message.proof.fileName}
                        className="aspect-[4/3] w-full object-cover object-top"
                      />
                      <span className="block truncate px-3 py-2 text-xs font-semibold text-primary">
                        {message.proof.fileName}
                      </span>
                    </button>
                  )}
                </article>
              ))}
            </div>

            {canAct && (
              <div className="grid gap-2 border-t border-border pt-3">
                <label className="grid gap-1 text-sm font-semibold">
                  Message customer
                  <textarea
                    rows={3}
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    placeholder="Ask a question or share an update. You can attach proof too."
                    className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-base font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  />
                </label>

                <input
                  ref={messageProofInputRef}
                  id={messageProofInputId}
                  type="file"
                  accept="image/*,.pdf"
                  className="sr-only"
                  onChange={(event) => {
                    const file = event.target.files?.[0]
                    if (!file) return
                    setDraftProof({
                      id: `msg-proof-${Date.now()}`,
                      fileName: file.name,
                      uploadedAt: 'Just now',
                      previewUrl: URL.createObjectURL(file),
                    })
                    event.target.value = ''
                  }}
                />

                {draftProof ? (
                  <div className="flex items-center gap-3 rounded-xl border border-border bg-surface-soft p-2.5">
                    <img
                      src={draftProof.previewUrl}
                      alt={draftProof.fileName}
                      className="size-12 rounded-lg border border-border object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-text">{draftProof.fileName}</p>
                      <p className="text-xs text-text-muted">Attached to this message</p>
                    </div>
                    <Button
                      variant="secondary"
                      size="icon"
                      className="rounded-full"
                      aria-label="Remove attachment"
                      startIcon={<X />}
                      onClick={() => setDraftProof(null)}
                    />
                  </div>
                ) : (
                  <Button
                    type="button"
                    variant="secondary"
                    className="w-full justify-start rounded-xl sm:w-auto"
                    startIcon={<Paperclip />}
                    onClick={() => messageProofInputRef.current?.click()}
                  >
                    Attach proof
                  </Button>
                )}

                <Button
                  type="button"
                  className="w-full sm:w-auto"
                  startIcon={<Send />}
                  disabled={!draft.trim() && !draftProof}
                  onClick={sendMessage}
                >
                  Send message
                </Button>
              </div>
            )}
          </Panel>

          <Panel contentClassName="grid gap-0">
            <dl className="grid gap-0">
              <MetaRow label="Customer">
                <Link
                  to={`/customers/${detail.customerId}`}
                  className="font-semibold text-primary underline-offset-2 hover:underline"
                >
                  {detail.customer}
                </Link>
              </MetaRow>
              <MetaRow label="Order">
                <Link
                  to={`/orders/${detail.orderId}`}
                  className="font-semibold text-primary underline-offset-2 hover:underline"
                >
                  {detail.orderId}
                </Link>
                <span className="text-text-muted"> · {detail.orderStatus}</span>
              </MetaRow>
              <MetaRow label="They should receive">{detail.expectedAmount}</MetaRow>
              <MetaRow label="Account">{detail.account}</MetaRow>
              <MetaRow label="Original decision">
                <div>
                  <p>{detail.originalDecision}</p>
                  <p className="mt-1 text-xs text-text-muted">{detail.originalNote}</p>
                </div>
              </MetaRow>
            </dl>
          </Panel>

          <Panel title="Proofs" titleId="complaint-proofs" contentClassName="grid gap-3">
            {proofs.length === 0 ? (
              <p className="text-sm text-text-muted">No proofs uploaded yet.</p>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {proofs.map((proof) => (
                  <article
                    key={proof.id}
                    className="overflow-hidden rounded-xl border border-border bg-surface-soft"
                  >
                    <button
                      type="button"
                      className="block w-full cursor-pointer p-3 text-left"
                      onClick={() => setActiveProof(proof)}
                    >
                      <img
                        src={proof.previewUrl}
                        alt={proof.fileName}
                        className="aspect-[4/3] w-full rounded-lg border border-border object-cover object-top"
                      />
                    </button>
                    <div className="grid gap-2 p-3">
                      <div>
                        <p className="truncate text-sm font-semibold text-text">{proof.fileName}</p>
                        <p className="text-xs text-text-muted">Uploaded · {proof.uploadedAt}</p>
                      </div>
                      <Button
                        variant="secondary"
                        size="compact"
                        className="rounded-full px-3 py-1.5"
                        startIcon={<Eye />}
                        onClick={() => setActiveProof(proof)}
                      >
                        View proof
                      </Button>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {canAct && (
              <div className="grid gap-2 rounded-xl border border-dashed border-border bg-surface-soft p-3">
                <p className="text-sm font-semibold text-text">Upload proof</p>
                <p className="text-xs text-text-muted">
                  Attach transfer screenshots or bank confirmations without resolving the complaint.
                </p>
                <input
                  ref={proofInputRef}
                  id={proofInputId}
                  type="file"
                  accept="image/*,.pdf"
                  className="sr-only"
                  onChange={(event) => {
                    const file = event.target.files?.[0]
                    if (!file) return
                    setProofs((previous) => [
                      {
                        id: `proof-${Date.now()}`,
                        fileName: file.name,
                        uploadedAt: 'Just now',
                        previewUrl: URL.createObjectURL(file),
                      },
                      ...previous,
                    ])
                    setNotice('Proof uploaded. Complaint stays open.')
                    event.target.value = ''
                  }}
                />
                <Button
                  variant="secondary"
                  className="w-full rounded-xl"
                  startIcon={<Upload />}
                  onClick={() => proofInputRef.current?.click()}
                >
                  Upload proof
                </Button>
              </div>
            )}
          </Panel>
        </div>

        <div className="grid gap-4 lg:sticky lg:top-4">
          {canAct ? (
            <>
              <Panel title="Record a new payout" titleId="record-payout" contentClassName="grid gap-3">
                <Input
                  label="New payout reference"
                  variant="filled"
                  className="h-11 rounded-xl"
                  value={payoutReference}
                  onChange={(event) => setPayoutReference(event.target.value)}
                  placeholder="Bank session or transfer ID"
                />
                <label className="grid gap-1 text-sm font-semibold">
                  Reply
                  <textarea
                    rows={3}
                    value={payoutReply}
                    onChange={(event) => setPayoutReply(event.target.value)}
                    placeholder="What you sent, and where."
                    className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-base font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  />
                </label>
                <Button
                  type="button"
                  className="w-full min-h-11"
                  startIcon={<Paperclip />}
                  onClick={() =>
                    setNotice('Payout recorded and complaint resolved in this demo.')
                  }
                >
                  Record payout and resolve
                </Button>
              </Panel>

              <Panel
                title="Stand by the earlier decision"
                titleId="stand-by-decision"
                contentClassName="grid gap-3"
              >
                <label className="grid gap-1 text-sm font-semibold">
                  Reply
                  <textarea
                    rows={3}
                    value={standByReply}
                    onChange={(event) => setStandByReply(event.target.value)}
                    placeholder="Explain why the earlier payout stands"
                    className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-base font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  />
                </label>
                <Button
                  type="button"
                  variant="secondary"
                  className="w-full min-h-11"
                  onClick={() =>
                    setNotice('Complaint resolved without a new payout in this demo.')
                  }
                >
                  Resolve without a new payout
                </Button>
              </Panel>
            </>
          ) : (
            <aside className="rounded-2xl border border-border bg-surface px-4 py-3 text-sm text-text-muted">
              This complaint is closed. Messaging and proof upload are read-only.
            </aside>
          )}
        </div>
      </div>

      {activeProof && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-primary/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Proof preview"
          onClick={() => setActiveProof(null)}
        >
          <div
            className="relative max-h-[90dvh] w-full max-w-3xl overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
              <div className="min-w-0">
                <p className="truncate font-semibold text-text">{activeProof.fileName}</p>
                <p className="text-xs text-text-muted">Uploaded · {activeProof.uploadedAt}</p>
              </div>
              <Button
                variant="secondary"
                size="icon"
                className="rounded-full"
                aria-label="Close proof preview"
                startIcon={<X />}
                onClick={() => setActiveProof(null)}
              />
            </div>
            <div className="max-h-[calc(90dvh-4rem)] overflow-auto bg-surface-soft p-4">
              <img
                src={activeProof.previewUrl}
                alt={activeProof.fileName}
                className="mx-auto max-h-[70dvh] w-auto max-w-full rounded-xl border border-border bg-surface"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
