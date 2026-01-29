'use client'

import { forwardRef } from 'react'
import { Input } from '@workspace/ui/components/input'
import { Label } from '@workspace/ui/components/label'
import { cn } from '@workspace/ui/lib/utils'

interface NumberInputProps extends Omit<React.ComponentProps<'input'>, 'type' | 'onChange'> {
  label: string
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  step?: number
  suffix?: string
}

export const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>(
  ({ label, value, onChange, min = 0, max, step = 1, suffix, className, ...props }, ref) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const rawValue = e.target.value.replace(/[^0-9.-]/g, '')
      const numValue = parseFloat(rawValue) || 0
      const clampedValue = max !== undefined ? Math.min(Math.max(numValue, min), max) : Math.max(numValue, min)
      onChange(clampedValue)
    }

    return (
      <div className={cn('space-y-2', className)}>
        <Label>{label}</Label>
        <div className="relative">
          <Input
            ref={ref}
            type="text"
            inputMode="decimal"
            value={value}
            onChange={handleChange}
            className={suffix ? 'pr-12' : ''}
            {...props}
          />
          {suffix && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              {suffix}
            </span>
          )}
        </div>
      </div>
    )
  }
)
NumberInput.displayName = 'NumberInput'
