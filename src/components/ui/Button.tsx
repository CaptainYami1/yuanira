import type { ComponentPropsWithRef, ReactNode } from 'react'

const variants = {
  primary: 'bg-primary text-on-primary hover:bg-[#185849]',
  secondary: 'bg-secondary text-on-secondary hover:bg-accent',
  ghost: 'text-primary underline underline-offset-2',
}

const sizes = {
  compact: 'min-h-6',
  default: 'min-h-10 px-4',
  icon: 'size-9',
}

export type ButtonProps = ComponentPropsWithRef<'button'> & {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  startIcon?: ReactNode
  endIcon?: ReactNode
}

export function Button({
  variant = 'primary',
  size = 'default',
  type = 'button',
  startIcon,
  endIcon,
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-full text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {startIcon && <span aria-hidden="true" className="shrink-0 [&>svg]:size-4">{startIcon}</span>}
      {children}
      {endIcon && <span aria-hidden="true" className="shrink-0 [&>svg]:size-4">{endIcon}</span>}
    </button>
  )
}
