import type { CompoundInterestInput, CompoundInterestResult, YearlyBreakdown } from '../types'

/**
 * Calculate Compound Interest with Regular Contributions
 *
 * Formula: FV = PV × (1 + r/n)^(n×t) + PMT × [((1 + r/n)^(n×t) - 1) / (r/n)]
 *
 * Where:
 * - FV = Future Value
 * - PV = Present Value (Principal)
 * - PMT = Regular contribution amount (monthly)
 * - r = Annual Interest Rate (decimal)
 * - n = Compounding Frequency per year
 * - t = Time in years
 */
export function calculateCompoundInterest(input: CompoundInterestInput): CompoundInterestResult {
  const { principal, monthlyContribution, annualRate, years, compoundingFrequency } = input

  const rate = annualRate / 100
  const periodicRate = rate / compoundingFrequency
  const totalPeriods = compoundingFrequency * years

  // Convert monthly contribution to per-period contribution
  const contributionPerPeriod = monthlyContribution * (12 / compoundingFrequency)

  // Future Value of Principal
  const fvPrincipal = principal * Math.pow(1 + periodicRate, totalPeriods)

  // Future Value of Series of Contributions
  let fvContributions = 0
  if (periodicRate > 0) {
    fvContributions =
      contributionPerPeriod * ((Math.pow(1 + periodicRate, totalPeriods) - 1) / periodicRate)
  } else {
    fvContributions = contributionPerPeriod * totalPeriods
  }

  const futureValue = fvPrincipal + fvContributions
  const totalContributions = principal + monthlyContribution * 12 * years
  const totalInterest = futureValue - totalContributions

  const yearlyBreakdown = calculateYearlyBreakdownWithContributions(
    principal,
    monthlyContribution,
    periodicRate,
    compoundingFrequency,
    years
  )

  return {
    futureValue: Math.round(futureValue * 100) / 100,
    totalContributions: Math.round(totalContributions * 100) / 100,
    totalInterest: Math.round(totalInterest * 100) / 100,
    yearlyBreakdown,
  }
}

function calculateYearlyBreakdownWithContributions(
  principal: number,
  monthlyContribution: number,
  periodicRate: number,
  compoundingFrequency: number,
  years: number
): YearlyBreakdown[] {
  const breakdown: YearlyBreakdown[] = []
  let currentBalance = principal
  let totalInterestAccumulated = 0
  const contributionPerPeriod = monthlyContribution * (12 / compoundingFrequency)

  for (let year = 1; year <= years; year++) {
    const startBalance = currentBalance
    let yearEndBalance = startBalance

    // Calculate balance after each compounding period in the year
    for (let period = 0; period < compoundingFrequency; period++) {
      yearEndBalance = yearEndBalance * (1 + periodicRate) + contributionPerPeriod
    }

    const yearContributions = monthlyContribution * 12
    const yearInterest = yearEndBalance - startBalance - yearContributions
    totalInterestAccumulated += yearInterest

    breakdown.push({
      year,
      startBalance: Math.round(startBalance * 100) / 100,
      interest: Math.round(yearInterest * 100) / 100,
      endBalance: Math.round(yearEndBalance * 100) / 100,
      totalInterest: Math.round(totalInterestAccumulated * 100) / 100,
    })

    currentBalance = yearEndBalance
  }

  return breakdown
}

/**
 * Validate Compound Interest inputs
 */
export function validateCompoundInterestInput(input: Partial<CompoundInterestInput>): string[] {
  const errors: string[] = []

  if (input.principal === undefined || input.principal < 0) {
    errors.push('Principal must be 0 or greater')
  }

  if (input.monthlyContribution === undefined || input.monthlyContribution < 0) {
    errors.push('Monthly contribution must be 0 or greater')
  }

  if (
    input.principal !== undefined &&
    input.monthlyContribution !== undefined &&
    input.principal === 0 &&
    input.monthlyContribution === 0
  ) {
    errors.push('Either principal or monthly contribution must be greater than 0')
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
