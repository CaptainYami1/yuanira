import type { ReactNode } from 'react'

export type PageHeaderProps = {
  title: ReactNode
  description?: ReactNode
  titleId?: string
  className?: string
}

export function PageHeader({
  title,
  description,
  titleId = 'page-title',
  className = '',
}: PageHeaderProps) {
  return (
    <div className={className}>
      <h1
        id={titleId}
        className="text-xl font-bold tracking-tight text-primary sm:text-3xl"
      >
        {title}
      </h1>
      {description != null && (
        <p className="mt-1 max-w-prose text-sm text-text-muted">{description}</p>
      )}
    </div>
  )
}
