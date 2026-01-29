'use client'

import { forwardRef } from 'react'
import { Input } from '@workspace/ui/components/input'
import { Label } from '@workspace/ui/components/label'
import { useLocale } from '@/contexts/locale-context'
import { cn } from '@workspace/ui/lib/utils'

interface CurrencyInputProps extends Omit<React.ComponentProps<'input'>, 'type' | 'onChange'> {
  label: string
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  tooltip?: string
}

export const CurrencyInput = forwardRef<HTMLInputElement, CurrencyInputProps>(
  ({ label, value, onChange, min = 0, max, className, ...props }, ref) => {
    const { regionConfig } = useLocale()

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
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            {regionConfig.currencySymbol}
          </span>
          <Input
            ref={ref}
            type="text"
            inputMode="numeric"
            value={value.toLocaleString(regionConfig.locale)}
            onChange={handleChange}
            className="pl-8"
            {...props}
          />
        </div>
      </div>
    )
  }
)
CurrencyInput.displayName = 'CurrencyInput'
