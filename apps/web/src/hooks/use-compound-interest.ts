'use client'

import { useState, useMemo, useCallback } from 'react'
import { calculateCompoundInterest, type CompoundInterestInput } from '@workspace/calculator-core'

interface FormState {
  principal: number
  monthlyContribution: number
  annualRate: number
  years: number
  compoundingFrequency: string
}

const DEFAULT_VALUES: FormState = {
  principal: 10000,
  monthlyContribution: 500,
  annualRate: 7,
  years: 10,
  compoundingFrequency: '12',
}

export function useCompoundInterest(initialValues?: Partial<FormState>) {
  const [formState, setFormState] = useState<FormState>({
    ...DEFAULT_VALUES,
    ...initialValues,
  })

  const updateField = useCallback(<K extends keyof FormState>(field: K, value: FormState[K]) => {
    setFormState((prev) => ({ ...prev, [field]: value }))
  }, [])

  const reset = useCallback(() => {
    setFormState(DEFAULT_VALUES)
  }, [])

  const result = useMemo(() => {
    const input: CompoundInterestInput = {
      principal: formState.principal,
      monthlyContribution: formState.monthlyContribution,
      annualRate: formState.annualRate,
      years: formState.years,
      compoundingFrequency: parseInt(formState.compoundingFrequency),
    }

    return calculateCompoundInterest(input)
  }, [formState])

  const chartData = useMemo(() => {
    return result.yearlyBreakdown.map((row) => ({
      year: row.year,
      principal:
        formState.principal + formState.monthlyContribution * 12 * row.year,
      interest: row.totalInterest,
      total: row.endBalance,
    }))
  }, [result.yearlyBreakdown, formState.principal, formState.monthlyContribution])

  return {
    formState,
    updateField,
    reset,
    result,
    chartData,
  }
}
