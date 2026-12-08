import { Panel } from '../../../../components/ui/Panel'
import type { QuoteLine } from '../../orderDetailTypes'

type QuoteCardProps = {
  lines: QuoteLine[]
  note: string
}

export function QuoteCard({ lines, note }: QuoteCardProps) {
  return (
    <Panel contentClassName="grid gap-0">
      <dl className="grid gap-0">
        {lines.map((line, index) => (
          <div
            key={line.label}
            className={`flex items-baseline justify-between gap-4 py-3 ${index > 0 ? 'border-t border-border' : ''}`}
          >
            <dt className="text-sm text-text-muted">{line.label}</dt>
            <dd
              className={`text-right tabular-nums ${
                line.emphasize ? 'text-lg font-bold text-primary' : 'text-sm font-semibold text-text'
              }`}
            >
              {line.value}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 border-t border-border pt-3 text-xs leading-relaxed text-text-muted">
        {note}
      </p>
    </Panel>
  )
}
