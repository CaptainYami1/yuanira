import React from 'react'
import { Link } from 'react-router'

export const LeftDesign = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="grid h-dvh grid-rows-[minmax(0,1fr)] place-items-center overflow-clip p-2 sm:p-4 lg:px-8 short:p-2">
      <div className="grid max-h-full min-h-0 w-full max-w-[34rem] grid-rows-[auto_minmax(0,1fr)] overflow-clip rounded-2xl border border-border bg-surface shadow-[0_1.25rem_3.75rem_rgb(16_63_54_/_9%)] md:max-w-[66rem] md:grid-cols-2 md:grid-rows-[minmax(0,1fr)] md:rounded-3xl short-wide:max-w-4xl short-wide:grid-cols-2 short-wide:grid-rows-[minmax(0,1fr)]">
        <aside
          className="flex min-w-0 flex-col gap-2 bg-primary bg-[radial-gradient(ellipse_at_80%_30%,#216351,transparent_70%)] px-4 py-2.5 text-on-primary md:justify-between md:gap-4 md:p-6 lg:p-10 short:py-2.5 short-wide:justify-between short-wide:p-3 short-narrow:py-1.5"
          aria-label="About Yuanira"
        >
          <Link
            className="self-start rounded-sm text-2xl leading-none font-bold tracking-[-0.07em] focus-visible:outline-2 focus-visible:outline-offset-2 md:text-3xl"
            to="/"
            aria-label="Yuanira demo hub"
          >
            yuanira<span className="text-accent">.</span>
          </Link>
          <div
            className="relative hidden min-h-32 flex-1 place-items-center md:grid short-wide:hidden"
            aria-hidden="true"
          >
            <span className="absolute aspect-[2.25] w-[85%] max-w-72 -rotate-24 rounded-[50%] border border-accent/40" />
            <span className="absolute aspect-[2.25] w-[85%] max-w-72 rotate-24 rounded-[50%] border border-accent/40" />
            <span className="z-10 col-start-1 row-start-1 grid aspect-square w-[clamp(4rem,8vw,6.5rem)] -translate-x-[39%] -translate-y-[20%] -rotate-12 place-items-center rounded-full border-4 border-double bg-accent text-[clamp(2rem,4vw,3.25rem)] font-bold text-primary shadow-xl">¥</span>
            <span className="z-10 col-start-1 row-start-1 grid aspect-square w-[clamp(4rem,8vw,6.5rem)] translate-x-[39%] translate-y-[20%] rotate-12 place-items-center rounded-full border-4 border-double bg-on-primary text-[clamp(2rem,4vw,3.25rem)] font-bold text-primary shadow-xl">₦</span>
          </div>
          <div className="hidden md:block [@media(min-height:580px)]:block short-wide:block">
            <p className="flex items-center gap-2 text-xs font-semibold tracking-widest text-accent uppercase">
              <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
              RMB / NGN exchange
            </p>
            <p className="mt-1 hidden text-2xl leading-[1.08] font-bold tracking-[-0.055em] md:my-2 md:block md:text-[clamp(2.15rem,4.5vw,3.6rem)] [@media(min-height:720px)]:block short-wide:block short-wide:text-lg">
              Two currencies.<br className="hidden md:block" /> One desk.
            </p>
            <p className="hidden max-w-[30ch] text-sm leading-relaxed text-secondary md:block short-wide:hidden">
              Review transfers, verify customers, and record payouts in one place.
            </p>
          </div>
        </aside>

        {children}
      </div>
    </main>
  )
}
