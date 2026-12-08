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
      className={`min-w-0 rounded-2xl border border-border bg-surface p-3.5 shadow-[0_0.5rem_1.5rem_rgb(16_63_54_/_4%)] sm:p-4 ${className}`}
    >
      <p className="text-sm font-semibold text-text-muted">{label}</p>
      <p className="mt-2 text-2xl font-bold tracking-tight text-primary sm:text-3xl">
        {value}
      </p>
      {hint != null && hint !== false && (
        <p className="mt-1 text-xs text-text-muted">{hint}</p>
      )}
    </article>
  )
}
