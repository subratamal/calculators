import Link from 'next/link'
import { Calculator, Github, Twitter } from 'lucide-react'

const footerLinks = {
  calculators: [
    { href: '/financial/compound-interest', label: 'Compound Interest' },
    { href: '/financial/loan-emi', label: 'Loan EMI' },
    { href: '/financial/mortgage', label: 'Mortgage' },
    { href: '/investment/sip', label: 'SIP Calculator' },
    { href: '/tax/income-tax', label: 'Income Tax' },
  ],
  resources: [
    { href: '/about', label: 'About Us' },
    { href: '/blog', label: 'Blog' },
    { href: '/faq', label: 'FAQ' },
    { href: '/contact', label: 'Contact' },
  ],
  legal: [
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms of Service' },
  ],
}

export function Footer() {
  return (
    <footer style={{ borderColor: 'hsl(var(--border))', backgroundColor: 'hsl(var(--secondary) / 0.3)' }} className="border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, hsl(262 83% 58%) 0%, hsl(280 80% 50%) 100%)' }}
              >
                <Calculator className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg">Calculators</span>
            </Link>
            <p style={{ color: 'hsl(var(--muted-foreground))' }} className="text-sm leading-relaxed mb-4">
              Free online financial calculators to help you make smarter decisions about your money.
            </p>
            <div className="flex gap-3">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors hover:bg-secondary"
                style={{ color: 'hsl(var(--muted-foreground))' }}
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors hover:bg-secondary"
                style={{ color: 'hsl(var(--muted-foreground))' }}
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Calculators */}
          <div>
            <h3 className="font-semibold mb-4">Calculators</h3>
            <ul className="space-y-3">
              {footerLinks.calculators.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-foreground"
                    style={{ color: 'hsl(var(--muted-foreground))' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-foreground"
                    style={{ color: 'hsl(var(--muted-foreground))' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-foreground"
                    style={{ color: 'hsl(var(--muted-foreground))' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t" style={{ borderColor: 'hsl(var(--border))' }}>
          <p style={{ color: 'hsl(var(--muted-foreground))' }} className="text-sm text-center">
            &copy; {new Date().getFullYear()} Calculators. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
