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
    <article className="flex flex-col gap-3 rounded-xl border border-border bg-surface-soft p-4">
      <div>
        <h3 className="text-sm font-bold text-primary">{title}</h3>
        <p className="mt-1.5 text-sm font-semibold text-text">{detail}</p>
        <p className="mt-1 text-xs text-text-muted">{meta}</p>
      </div>
      <Button
        variant="secondary"
        className="mt-auto w-full rounded-xl hover:bg-accent/40 sm:w-auto"
        onClick={() => navigate(to)}
      >
        {action}
      </Button>
    </article>
  )
}
