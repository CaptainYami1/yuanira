import { useId } from 'react'
import type { ComponentPropsWithRef, ReactNode } from 'react'

const variants = {
  default: 'border-[#87998f] bg-surface focus-visible:outline-primary',
  filled: 'border-border bg-surface-soft focus-visible:outline-primary',
  error: 'border-danger bg-surface focus-visible:outline-danger',
}

export type InputProps = Omit<ComponentPropsWithRef<'input'>, 'children'> & {
  label: ReactNode
  variant?: keyof typeof variants
  startIcon?: ReactNode
  endIcon?: ReactNode
  endAction?: ReactNode
  containerClassName?: string
}

export function Input({
  label,
  variant = 'default',
  startIcon,
  endIcon,
  endAction,
  containerClassName = '',
  className = '',
  id,
  type = 'text',
  'aria-invalid': ariaInvalid,
  ...props
}: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const endPadding = endAction
    ? (endIcon ? 'pr-20' : 'pr-12')
    : (endIcon ? 'pr-10' : 'pr-3')

  return (
    <div className={`grid min-w-0 gap-1 text-sm font-semibold ${containerClassName}`}>
      <label htmlFor={inputId}>{label}</label>
      <div className="relative min-w-0">
        {startIcon && (
          <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 grid w-9 place-items-center text-text-muted [&>svg]:size-4">
            {startIcon}
          </span>
        )}
        <input
          {...props}
          id={inputId}
          type={type}
          aria-invalid={ariaInvalid ?? (variant === 'error' ? true : undefined)}
          className={`w-full min-w-0 rounded-full border py-1.5 text-base font-normal focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 ${variants[variant]} ${startIcon ? 'pl-10' : 'pl-3'} ${endPadding} ${className}`}
        />
        {(endIcon || endAction) && (
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-1">
            {endIcon && (
              <span aria-hidden="true" className="grid w-8 place-items-center text-text-muted [&>svg]:size-4">
                {endIcon}
              </span>
            )}
            {endAction && <div className="pointer-events-auto grid w-10 place-items-center">{endAction}</div>}
          </div>
        )}
      </div>
    </div>
  )
}
