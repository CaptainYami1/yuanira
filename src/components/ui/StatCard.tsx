import type { ReactNode } from 'react'

export type StatCardProps = {
  label: ReactNode
  value: ReactNode
  hint?: ReactNode
  className?: string
}

export function StatCard({ label, value, hint, className = '' }: StatCardProps) {
  return (
    <article
      className={`rounded-2xl border border-border bg-surface p-4 shadow-[0_0.5rem_1.5rem_rgb(16_63_54_/_4%)] ${className}`}
    >
      <p className="text-sm font-semibold text-text-muted">{label}</p>
      <p className="mt-2 text-3xl font-bold tracking-tight text-primary">{value}</p>
      {hint != null && hint !== false && (
        <p className="mt-1 text-xs text-text-muted">{hint}</p>
      )}
    </article>
  )
}
