import type { ReactNode } from 'react'

type BodyProps = {
  children: ReactNode
}

export function Body({ children }: BodyProps) {
  return (
    <main className="min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain bg-background">
      <div className="mx-auto w-full max-w-7xl min-w-0 px-3 py-4 sm:px-4 sm:py-5 lg:px-6 lg:py-6">
        {children}
      </div>
    </main>
  )
}
