import { useId, useState } from 'react'
import { Button } from './Button'
import { Input } from './Input'
import type { InputProps } from './Input'

export type PasswordInputProps = Omit<InputProps, 'type' | 'endAction'>

export function PasswordInput({ id, disabled, ...props }: PasswordInputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const [visible, setVisible] = useState(false)

  return (
    <Input
      {...props}
      id={inputId}
      type={visible ? 'text' : 'password'}
      disabled={disabled}
      endAction={
        <Button
          variant="ghost"
          size="icon"
          disabled={disabled}
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-controls={inputId}
          onClick={() => setVisible((previous) => !previous)}
          startIcon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              {visible ? (
                <path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.3A10.7 10.7 0 0 1 12 5c5.5 0 9 7 9 7a14.8 14.8 0 0 1-2.1 3M6.3 6.3A16.9 16.9 0 0 0 3 12s3.5 7 9 7a9.5 9.5 0 0 0 4.1-1" />
              ) : (
                <>
                  <path d="M3 12s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7Z" />
                  <circle cx="12" cy="12" r="2.5" />
                </>
              )}
            </svg>
          }
        />
      }
    />
  )
}
