import type { Metadata } from 'next'
import { CompoundInterestCalculator } from './calculator'
import { EducationalContent } from './educational-content'
import { FAQSection } from './faq-section'

export const metadata: Metadata = {
  title: 'Compound Interest Calculator - Calculate Investment Growth',
  description:
    'Free compound interest calculator. See how your investments grow with the power of compound interest. Visualize growth with charts and detailed breakdowns.',
  keywords: [
    'compound interest calculator',
    'investment calculator',
    'compound interest formula',
    'investment growth',
    'savings calculator',
  ],
}

export default function CompoundInterestPage() {
  return (
    <div className="container py-8 md:py-12">
      <div className="mx-auto max-w-4xl space-y-12">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Compound Interest Calculator</h1>
          <p className="text-muted-foreground">
            Calculate how your investments grow with compound interest over time. Add monthly
            contributions to see how regular investing accelerates your wealth building.
          </p>
        </div>

        <CompoundInterestCalculator />

        <EducationalContent />

        <FAQSection />
      </div>
    </div>
  )
}
