import type { FutureValueInput, FutureValueResult, YearlyBreakdown } from '../types'

/**
 * Calculate Future Value of Money
 *
 * Formula: FV = PV × (1 + r/n)^(n×t)
 *
 * Where:
 * - FV = Future Value
 * - PV = Present Value (Principal)
 * - r = Annual Interest Rate (decimal)
 * - n = Compounding Frequency per year
 * - t = Time in years
 */
export function calculateFutureValue(input: FutureValueInput): FutureValueResult {
  const { principal, annualRate, years, compoundingFrequency } = input

  const rate = annualRate / 100
  const periodicRate = rate / compoundingFrequency

  const futureValue = principal * Math.pow(1 + periodicRate, compoundingFrequency * years)
  const totalInterest = futureValue - principal
  const growthPercentage = (totalInterest / principal) * 100

  const yearlyBreakdown = calculateYearlyBreakdown(
    principal,
    periodicRate,
    compoundingFrequency,
    years
  )

  return {
    futureValue: Math.round(futureValue * 100) / 100,
    totalInterest: Math.round(totalInterest * 100) / 100,
    growthPercentage: Math.round(growthPercentage * 100) / 100,
    yearlyBreakdown,
  }
}

function calculateYearlyBreakdown(
  principal: number,
  periodicRate: number,
  compoundingFrequency: number,
  years: number
): YearlyBreakdown[] {
  const breakdown: YearlyBreakdown[] = []
  let currentBalance = principal
  let totalInterestAccumulated = 0

  for (let year = 1; year <= years; year++) {
    const startBalance = currentBalance
    const endBalance = startBalance * Math.pow(1 + periodicRate, compoundingFrequency)
    const yearInterest = endBalance - startBalance
    totalInterestAccumulated += yearInterest

    breakdown.push({
      year,
      startBalance: Math.round(startBalance * 100) / 100,
      interest: Math.round(yearInterest * 100) / 100,
      endBalance: Math.round(endBalance * 100) / 100,
      totalInterest: Math.round(totalInterestAccumulated * 100) / 100,
    })

    currentBalance = endBalance
  }

  return breakdown
}

/**
 * Validate Future Value inputs
 */
export function validateFutureValueInput(input: Partial<FutureValueInput>): string[] {
  const errors: string[] = []

  if (input.principal === undefined || input.principal <= 0) {
    errors.push('Principal must be greater than 0')
  }

  if (input.annualRate === undefined || input.annualRate < 0 || input.annualRate > 100) {
    errors.push('Annual rate must be between 0 and 100')
  }

  if (input.years === undefined || input.years <= 0 || input.years > 100) {
    errors.push('Years must be between 1 and 100')
  }

  if (
    input.compoundingFrequency === undefined ||
    ![1, 2, 4, 12, 365].includes(input.compoundingFrequency)
  ) {
    errors.push('Invalid compounding frequency')
  }

  return errors
}
