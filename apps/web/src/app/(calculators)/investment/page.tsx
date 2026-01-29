import type { Metadata } from 'next'
import Link from 'next/link'
import { TrendingUp, BarChart3, PiggyBank, Calculator, Clock, Target } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription } from '@workspace/ui/components/card'

export const metadata: Metadata = {
  title: 'Investment Calculators - SIP, CAGR & DCF Tools',
  description:
    'Free online investment calculators including SIP, lump sum, CAGR, DCF, and retirement planning tools.',
}

const calculators = [
  {
    title: 'SIP Calculator',
    description: 'Calculate returns from Systematic Investment Plans',
    href: '/investment/sip',
    icon: TrendingUp,
  },
  {
    title: 'Lump Sum Calculator',
    description: 'Calculate growth of a one-time investment',
    href: '/investment/lump-sum',
    icon: PiggyBank,
  },
  {
    title: 'CAGR Calculator',
    description: 'Calculate Compound Annual Growth Rate of investments',
    href: '/investment/cagr',
    icon: BarChart3,
  },
  {
    title: 'DCF Calculator',
    description: 'Calculate intrinsic value using Discounted Cash Flow',
    href: '/investment/dcf',
    icon: Calculator,
  },
  {
    title: 'Retirement Calculator',
    description: 'Plan your retirement savings and withdrawals',
    href: '/investment/retirement',
    icon: Clock,
  },
]

export default function InvestmentPage() {
  return (
    <div className="container py-8 md:py-12">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Investment Calculators</h1>
        <p className="text-muted-foreground mb-8">
          Plan and analyze your investments with our comprehensive suite of investment calculators.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {calculators.map((calc) => (
            <Link key={calc.href} href={calc.href}>
              <Card className="h-full transition-colors hover:bg-muted/50">
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="rounded-lg bg-primary/10 p-2">
                    <calc.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{calc.title}</CardTitle>
                    <CardDescription>{calc.description}</CardDescription>
                  </div>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
