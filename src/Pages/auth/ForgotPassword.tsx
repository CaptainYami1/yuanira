import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { BackButton } from './component/BackButton'
import { LeftDesign } from './component/LeftDesign'

export default function ForgotPassword() {
  const navigate = useNavigate()
  const [notice, setNotice] = useState('')

  return (
    <LeftDesign>
      <section
        className="flex min-h-0 min-w-0 flex-col gap-3 overflow-y-auto overscroll-contain px-4 py-3 md:gap-4 md:p-6 lg:px-10 short:gap-2 short:py-2.5 short-wide:px-4 short-narrow:gap-1.5 short-narrow:py-1.5"
        aria-labelledby="forgot-password-title"
      >
        <header className="flex shrink-0 flex-wrap items-center justify-between gap-2 text-xs text-text-muted">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-2.5 py-1 font-semibold text-on-secondary">
            <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
            Staff workspace
          </span>
          <BackButton />
        </header>

        <div className="mx-auto my-auto w-full max-w-sm shrink-0 short-wide:max-w-md">
          <div>
            <h1
              id="forgot-password-title"
              className="text-2xl leading-tight font-bold tracking-tight sm:text-3xl lg:text-4xl short:text-2xl"
              tabIndex={-1}
            >
              Forgot password
            </h1>
            <p className="mt-1 text-sm text-text-muted short:text-xs">
              Enter your staff email to request a reset code.
            </p>
          </div>

          <form
            className="mt-4 grid gap-3 rounded-2xl border border-border bg-surface p-4 md:mt-5 md:gap-4 md:p-5 short:mt-2 short:gap-2 short:p-3"
            onSubmit={(event) => {
              event.preventDefault()
              const form = event.currentTarget
              const email = new FormData(form).get('email')
              if (typeof email !== 'string' || !email.trim()) {
                setNotice('Enter a valid staff email to continue.')
                return
              }
              navigate('/reset-password', { state: { email: email.trim() } })
            }}
          >
            <p className="rounded-lg border border-border bg-surface-soft px-3 py-1.5 text-xs empty:sr-only" role="status">
              {notice}
            </p>
            <Input
              label="Account email"
              className="h-10 md:h-11 short:h-10"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
            />
            <Button type="submit" className="w-full md:min-h-11 short:min-h-10">
              Request reset code
            </Button>
          </form>
        </div>
      </section>
    </LeftDesign>
  )
}
