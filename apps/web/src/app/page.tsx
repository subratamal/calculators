import Link from 'next/link'
import {
  Calculator,
  TrendingUp,
  Building2,
  PiggyBank,
  Wallet,
  BarChart3,
  Receipt,
  Clock,
  ArrowRight,
  Sparkles,
  Shield,
  Zap,
  Globe,
} from 'lucide-react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'

const calculatorCategories = [
  {
    title: 'Financial',
    description: 'Compound interest, loans, mortgages, and savings calculators',
    icon: Calculator,
    href: '/financial',
    gradient: 'from-violet-500 to-purple-600',
    bgGradient: 'from-violet-500/10 to-purple-600/10',
  },
  {
    title: 'Investment',
    description: 'SIP, lump sum, CAGR, and DCF analysis tools',
    icon: TrendingUp,
    href: '/investment',
    gradient: 'from-emerald-500 to-teal-600',
    bgGradient: 'from-emerald-500/10 to-teal-600/10',
  },
  {
    title: 'Tax',
    description: 'Income tax calculators for US, India, UK & EU',
    icon: Receipt,
    href: '/tax',
    gradient: 'from-orange-500 to-amber-600',
    bgGradient: 'from-orange-500/10 to-amber-600/10',
  },
  {
    title: 'Retirement',
    description: 'Plan your retirement with confidence',
    icon: Clock,
    href: '/investment/retirement',
    gradient: 'from-blue-500 to-indigo-600',
    bgGradient: 'from-blue-500/10 to-indigo-600/10',
  },
]

const featuredCalculators = [
  {
    title: 'Compound Interest',
    description: 'Watch your investments grow exponentially over time',
    href: '/financial/compound-interest',
    icon: TrendingUp,
    stats: '10M+ calculations',
  },
  {
    title: 'Loan EMI',
    description: 'Calculate exact monthly payments for any loan',
    href: '/financial/loan-emi',
    icon: Wallet,
    stats: '5M+ users',
  },
  {
    title: 'SIP Calculator',
    description: 'Plan systematic investments for long-term wealth',
    href: '/investment/sip',
    icon: PiggyBank,
    stats: 'Most popular',
  },
  {
    title: 'Income Tax',
    description: 'Estimate your tax liability accurately',
    href: '/tax/income-tax',
    icon: Receipt,
    stats: 'Multi-region',
  },
]

const features = [
  {
    icon: Sparkles,
    title: 'Beautiful Visualizations',
    description: 'Interactive charts and graphs that make complex data easy to understand at a glance.',
  },
  {
    icon: Shield,
    title: 'Save & Compare',
    description: 'Create an account to save unlimited calculations and compare different scenarios.',
  },
  {
    icon: Globe,
    title: 'Multi-Region Support',
    description: 'Automatic currency formatting and tax rules for US, India, UK, and Europe.',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Instant calculations with real-time updates as you adjust your inputs.',
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'hsl(var(--background))', color: 'hsl(var(--foreground))' }}>
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden hero-pattern">
          <div className="absolute inset-0 mesh-gradient" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40">
            <div className="text-center max-w-4xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8" style={{ backgroundColor: 'hsl(262 83% 58% / 0.1)' }}>
                <Sparkles className="w-4 h-4" style={{ color: 'hsl(262 83% 58%)' }} />
                <span className="text-sm font-medium" style={{ color: 'hsl(262 83% 58%)' }}>Free forever, no signup required</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
                Smart Financial
                <span className="block gradient-text">Calculators</span>
              </h1>

              <p className="text-lg md:text-xl max-w-2xl mx-auto mb-10" style={{ color: 'hsl(var(--muted-foreground))' }}>
                Make informed decisions about your money with our suite of powerful,
                beautifully designed financial tools. Free, fast, and accurate.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/financial/compound-interest"
                  className="btn-primary inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-white font-semibold text-lg"
                >
                  Try Calculator
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/sign-up"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-lg border-2 transition-all hover:scale-105"
                  style={{ borderColor: 'hsl(var(--border))', backgroundColor: 'hsl(var(--background))' }}
                >
                  Create Free Account
                </Link>
              </div>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute top-20 left-10 w-72 h-72 rounded-full blur-3xl opacity-30" style={{ background: 'hsl(262 83% 58% / 0.3)' }} />
          <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl opacity-20" style={{ background: 'hsl(200 80% 50% / 0.3)' }} />
        </section>

        {/* Categories Section */}
        <section className="py-20 md:py-28" style={{ backgroundColor: 'hsl(var(--secondary) / 0.5)' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Calculator Categories</h2>
              <p style={{ color: 'hsl(var(--muted-foreground))' }} className="text-lg max-w-2xl mx-auto">
                Choose from our comprehensive collection of financial tools
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {calculatorCategories.map((category) => (
                <Link key={category.href} href={category.href} className="group">
                  <div
                    className="card-hover h-full p-6 rounded-2xl border"
                    style={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
                  >
                    <div
                      className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 bg-gradient-to-br ${category.bgGradient}`}
                    >
                      <category.icon className={`w-7 h-7 bg-gradient-to-r ${category.gradient} bg-clip-text`} style={{ color: 'hsl(262 83% 58%)' }} />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                      {category.title}
                    </h3>
                    <p style={{ color: 'hsl(var(--muted-foreground))' }} className="text-sm leading-relaxed">
                      {category.description}
                    </p>
                    <div className="mt-4 flex items-center gap-1 text-sm font-medium" style={{ color: 'hsl(262 83% 58%)' }}>
                      Explore
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Calculators */}
        <section className="py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Popular Calculators</h2>
              <p style={{ color: 'hsl(var(--muted-foreground))' }} className="text-lg max-w-2xl mx-auto">
                Our most-used tools trusted by millions worldwide
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {featuredCalculators.map((calc) => (
                <Link key={calc.href} href={calc.href} className="group">
                  <div
                    className="card-hover flex items-start gap-5 p-6 rounded-2xl border"
                    style={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}
                  >
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: 'linear-gradient(135deg, hsl(262 83% 58% / 0.15) 0%, hsl(200 80% 50% / 0.15) 100%)' }}
                    >
                      <calc.icon className="w-7 h-7" style={{ color: 'hsl(262 83% 58%)' }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                          {calc.title}
                        </h3>
                        <span
                          className="px-2 py-0.5 rounded-full text-xs font-medium"
                          style={{ backgroundColor: 'hsl(262 83% 58% / 0.1)', color: 'hsl(262 83% 58%)' }}
                        >
                          {calc.stats}
                        </span>
                      </div>
                      <p style={{ color: 'hsl(var(--muted-foreground))' }} className="text-sm">
                        {calc.description}
                      </p>
                    </div>
                    <ArrowRight
                      className="w-5 h-5 flex-shrink-0 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
                      style={{ color: 'hsl(262 83% 58%)' }}
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 md:py-28 relative overflow-hidden" style={{ backgroundColor: 'hsl(var(--secondary) / 0.5)' }}>
          <div className="absolute inset-0 hero-pattern opacity-50" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us?</h2>
              <p style={{ color: 'hsl(var(--muted-foreground))' }} className="text-lg max-w-2xl mx-auto">
                Built for accuracy, designed for simplicity
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <div key={feature.title} className="text-center">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5"
                    style={{ background: 'linear-gradient(135deg, hsl(262 83% 58% / 0.15) 0%, hsl(200 80% 50% / 0.15) 100%)' }}
                  >
                    <feature.icon className="w-8 h-8" style={{ color: 'hsl(262 83% 58%)' }} />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p style={{ color: 'hsl(var(--muted-foreground))' }} className="text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-28">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div
              className="p-10 md:p-16 rounded-3xl relative overflow-hidden"
              style={{ background: 'linear-gradient(135deg, hsl(262 83% 58%) 0%, hsl(280 80% 50%) 100%)' }}
            >
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.4"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
              <div className="relative">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Ready to take control of your finances?
                </h2>
                <p className="text-lg text-white/90 mb-8 max-w-xl mx-auto">
                  Join thousands of users who make smarter financial decisions every day.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/financial/compound-interest"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white font-semibold text-lg transition-all hover:scale-105"
                    style={{ color: 'hsl(262 83% 58%)' }}
                  >
                    Start Calculating
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
