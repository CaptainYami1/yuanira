import type { ReactNode } from 'react'

export type PanelProps = {
  title?: ReactNode
  titleId?: string
  children: ReactNode
  className?: string
  contentClassName?: string
}

export function Panel({
  title,
  titleId,
  children,
  className = '',
  contentClassName = '',
}: PanelProps) {
  return (
    <section
      className={`min-w-0 rounded-2xl border border-border bg-surface p-4 shadow-[0_0.5rem_1.5rem_rgb(16_63_54_/_4%)] sm:p-5 ${className}`}
      aria-labelledby={titleId}
    >
      {title != null && (
        <h2 id={titleId} className="text-base font-bold text-primary sm:text-lg">
          {title}
        </h2>
      )}
      <div className={`${title != null ? 'mt-3' : ''} ${contentClassName}`}>{children}</div>
    </section>
  )
}
