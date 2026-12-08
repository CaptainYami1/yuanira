import { useState } from 'react'
import { Link } from 'react-router'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { PasswordInput } from '../../components/ui/PasswordInput'
import { BackButton } from './component/BackButton'
import { LeftDesign } from './component/LeftDesign'

const inputClass = 'h-10 md:h-11 short:h-10'

export default function ResetPassword() {
  const [notice, setNotice] = useState('')

  return (
    <LeftDesign>
      <section
        className="flex min-h-0 min-w-0 flex-col gap-3 overflow-y-auto overscroll-contain px-4 py-3 md:gap-4 md:p-6 lg:px-10 short:gap-2 short:py-2.5 short-wide:px-4 short-narrow:gap-1.5 short-narrow:py-1.5"
        aria-labelledby="reset-password-title"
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
              id="reset-password-title"
              className="text-2xl leading-tight font-bold tracking-tight sm:text-3xl lg:text-4xl short:text-2xl"
              tabIndex={-1}
            >
              Reset password
            </h1>
            <p className="mt-1 text-sm text-text-muted short:text-xs">
              Enter your reset code and choose a new password.
            </p>
          </div>

          

          <form
            className="mt-4 grid gap-2.5 md:mt-5 md:gap-3 short:mt-2 short:gap-1.5"
            onSubmit={(event) => {
              event.preventDefault()
              setNotice('Password reset is not connected in this demo. No password was changed.')
            }}
          >
            <p className="rounded-lg border border-border bg-surface-soft px-3 py-1.5 text-xs empty:sr-only" role="status">
              {notice}
            </p>
            <Input
              label="Reset code"
              className={inputClass}
              name="code"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              required
              maxLength={12}
            />
            <PasswordInput
              label="New password"
              className={inputClass}
              name="password"
              autoComplete="new-password"
              required
              maxLength={128}
            />
            <PasswordInput
              label="Confirm new password"
              className={inputClass}
              name="confirmPassword"
              autoComplete="new-password"
              required
              maxLength={128}
            />
            <Button type="submit" className="mt-1 w-full md:min-h-11 short:min-h-10">
              Reset password
            </Button>
          </form>

          <div className="mt-4 grid gap-2 text-center text-sm short:mt-2">
            <Link
              to="/forgot-password"
              className="font-semibold text-primary underline underline-offset-2 transition-colors hover:text-[#185849]"
            >
              Use another email or request a new code
            </Link>
            <Link
              to="/login"
              className="text-text-muted underline underline-offset-2 transition-colors hover:text-primary"
            >
              Back to sign in
            </Link>
          </div>
        </div>

        
      </section>
    </LeftDesign>
  )
}
