import type { Metadata } from 'next'
import Link from 'next/link'
import { TrendingUp, Wallet, Home, PiggyBank, DollarSign, TrendingDown } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription } from '@workspace/ui/components/card'

export const metadata: Metadata = {
  title: 'Financial Calculators - Compound Interest, Loans & More',
  description:
    'Free online financial calculators including compound interest, loan EMI, mortgage, savings goal, NPV, and purchasing power calculators.',
}

const calculators = [
  {
    title: 'Compound Interest',
    description: 'Calculate the future value of your investments with compound interest',
    href: '/financial/compound-interest',
    icon: TrendingUp,
  },
  {
    title: 'Loan EMI',
    description: 'Calculate monthly EMI payments for personal, car, or education loans',
    href: '/financial/loan-emi',
    icon: Wallet,
  },
  {
    title: 'Mortgage',
    description: 'Calculate home loan payments including taxes, insurance, and PMI',
    href: '/financial/mortgage',
    icon: Home,
  },
  {
    title: 'Savings Goal',
    description: 'Find out how much you need to save to reach your financial goals',
    href: '/financial/savings-goal',
    icon: PiggyBank,
  },
  {
    title: 'NPV Calculator',
    description: 'Calculate Net Present Value for investment decisions',
    href: '/financial/npv',
    icon: DollarSign,
  },
  {
    title: 'Purchasing Power',
    description: 'See how inflation affects the value of your money over time',
    href: '/financial/purchasing-power',
    icon: TrendingDown,
  },
]

export default function FinancialPage() {
  return (
    <div className="container py-8 md:py-12">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Financial Calculators</h1>
        <p className="text-muted-foreground mb-8">
          Plan your finances with our comprehensive suite of financial calculators.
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
