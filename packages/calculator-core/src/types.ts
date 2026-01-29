export interface YearlyBreakdown {
  year: number
  startBalance: number
  interest: number
  endBalance: number
  totalInterest: number
}

export interface FutureValueInput {
  principal: number
  annualRate: number
  years: number
  compoundingFrequency: number
}

export interface FutureValueResult {
  futureValue: number
  totalInterest: number
  growthPercentage: number
  yearlyBreakdown: YearlyBreakdown[]
}

export interface CompoundInterestInput {
  principal: number
  monthlyContribution: number
  annualRate: number
  years: number
  compoundingFrequency: number
}

export interface CompoundInterestResult {
  futureValue: number
  totalContributions: number
  totalInterest: number
  yearlyBreakdown: YearlyBreakdown[]
}
