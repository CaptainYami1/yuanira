import { Link, useNavigate } from 'react-router'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { PasswordInput } from '../../components/ui/PasswordInput'
import { LeftDesign } from './component/LeftDesign'

const fieldClass = 'short-narrow:col-span-2'
const inputClass = 'h-10 md:h-11 short:h-10'

export default function Login() {
  const navigate = useNavigate()

  return (
   <LeftDesign>

        <section
          className="flex min-h-0 min-w-0 flex-col gap-3 overflow-y-auto overscroll-contain px-4 py-3 md:gap-4 md:p-6 lg:px-10 short:gap-2 short:py-2.5 short-wide:px-4 short-narrow:gap-1.5 short-narrow:py-1.5"
          aria-labelledby="desk-auth-title"
        >
          <header className="flex shrink-0 flex-wrap items-center justify-between gap-2 text-xs text-text-muted">
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-2.5 py-1 font-semibold text-on-secondary">
              <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
              Staff workspace
            </span>
          </header>

          <div className="mx-auto my-auto w-full max-w-sm shrink-0 short-wide:max-w-md">
            <div>
              <h1 id="desk-auth-title" className="text-2xl leading-tight font-bold tracking-tight sm:text-3xl lg:text-4xl short:text-2xl" tabIndex={-1}>
                Admin sign in
              </h1>
              <p className="mt-1 text-sm text-text-muted short:text-xs">Use your staff credentials to access the exchange desk.</p>
            </div>

            <form
              data-form="admin-sign-in"
              className="my-3 grid gap-2.5 md:my-5 md:gap-3 short:my-2 short:gap-1.5 short-wide:grid-cols-2 short-narrow:grid-cols-[auto_minmax(0,1fr)]"
              onSubmit={(event) => {
                event.preventDefault()
                navigate('/overview')
              }}
            >
              <Input
                label="Email address"
                containerClassName={fieldClass}
                className={inputClass}
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="username"
                required
                maxLength={254}
              />
              <PasswordInput
                label="Password"
                containerClassName={fieldClass}
                className={inputClass}
                name="password"
                autoComplete="current-password"
                required
                maxLength={128}
              />
              <Link
                to="/forgot-password"
                className="justify-self-end text-sm font-semibold text-primary underline underline-offset-2 short-wide:justify-self-start short-narrow:pr-2 short-narrow:text-xs"
                data-action="forgot-password"
              >
                Forgot password?
              </Link>
              <Button
                type="submit"
                className="md:min-h-11 short:min-h-10"
                endIcon="→"
              >
                Sign in
              </Button>
            </form>
          </div>
        </section>
        </LeftDesign>
  )
}
