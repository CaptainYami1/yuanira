import { useNavigate } from 'react-router'
import { Button } from '../../../components/ui/Button'

export type PriorityQueueCardProps = {
  title: string
  detail: string
  meta: string
  action: string
  to: string
}

export function PriorityQueueCard({
  title,
  detail,
  meta,
  action,
  to,
}: PriorityQueueCardProps) {
  const navigate = useNavigate()

  return (
    <article className="flex min-w-0 flex-col gap-3 rounded-xl border border-border bg-surface-soft p-3.5 sm:p-4">
      <div className="min-w-0">
        <h3 className="text-sm font-bold text-primary">{title}</h3>
        <p className="mt-1.5 truncate text-sm font-semibold text-text">{detail}</p>
        <p className="mt-1 break-words text-xs text-text-muted">{meta}</p>
      </div>
      <Button
        variant="secondary"
        className="mt-auto w-full rounded-xl hover:bg-accent/40"
        onClick={() => navigate(to)}
      >
        {action}
      </Button>
    </article>
  )
}
