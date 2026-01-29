import type { Metadata } from 'next'
import Link from 'next/link'
import { Receipt, Globe } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription } from '@workspace/ui/components/card'

export const metadata: Metadata = {
  title: 'Tax Calculators - Income Tax for US, India, UK & EU',
  description:
    'Free online tax calculators for income tax estimation. Supports US, India, UK, and EU tax systems.',
}

const calculators = [
  {
    title: 'Income Tax Calculator',
    description: 'Calculate income tax for your region (US, India, UK, EU)',
    href: '/tax/income-tax',
    icon: Receipt,
  },
]

export default function TaxPage() {
  return (
    <div className="container py-8 md:py-12">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Tax Calculators</h1>
        <p className="text-muted-foreground mb-8">
          Estimate your tax liability with our region-specific tax calculators.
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

        <div className="mt-8 p-6 bg-muted/50 rounded-lg">
          <div className="flex items-center gap-2 mb-4">
            <Globe className="h-5 w-5 text-primary" />
            <h2 className="font-semibold">Multi-Region Support</h2>
          </div>
          <p className="text-sm text-muted-foreground">
            Our tax calculators automatically adapt to your selected region. Switch between US,
            India, UK, and EU tax systems using the region selector in the header.
          </p>
        </div>
      </div>
    </div>
  )
}
