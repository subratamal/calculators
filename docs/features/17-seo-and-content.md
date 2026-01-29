# Feature: SEO & Educational Content

> **Priority:** Throughout all phases
> **Dependencies:** Foundation Setup, Calculators
> **Estimated Scope:** SEO optimization and content for all pages

---

## Goal

Optimize the application for search engines to drive organic traffic. Each calculator page should rank for relevant keywords through proper technical SEO, structured data, and high-quality educational content that provides value to users.

---

## Technical SEO

### Meta Tags

#### Per-Page Metadata
```typescript
// Example: apps/web/app/(calculators)/financial/loan-emi/page.tsx
export const metadata: Metadata = {
  title: 'Loan EMI Calculator - Calculate Monthly EMI Online | CalcHub',
  description: 'Free online EMI calculator to calculate your monthly loan installment. Enter principal, interest rate, and tenure to get instant EMI, total interest, and amortization schedule.',
  keywords: ['EMI calculator', 'loan EMI calculator', 'home loan EMI', 'car loan EMI', 'monthly installment calculator'],
  openGraph: {
    title: 'Loan EMI Calculator',
    description: 'Calculate your monthly loan EMI instantly',
    type: 'website',
    images: ['/og/loan-emi.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Loan EMI Calculator',
    description: 'Calculate your monthly loan EMI instantly',
  },
  alternates: {
    canonical: 'https://calchub.com/financial/loan-emi',
  },
};
```

#### Checklist
- [ ] Unique title for each page (< 60 chars)
- [ ] Unique description for each page (150-160 chars)
- [ ] Relevant keywords
- [ ] Open Graph tags
- [ ] Twitter Card tags
- [ ] Canonical URLs
- [ ] Robots meta (index, follow)

### Structured Data (JSON-LD)

#### WebApplication Schema
```json
{
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Loan EMI Calculator",
  "description": "Calculate your monthly loan EMI with detailed amortization schedule",
  "url": "https://calchub.com/financial/loan-emi",
  "applicationCategory": "FinanceApplication",
  "operatingSystem": "Any",
  "browserRequirements": "Requires JavaScript",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  },
  "author": {
    "@type": "Organization",
    "name": "CalcHub"
  }
}
```

#### FAQPage Schema
```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is EMI?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "EMI stands for Equated Monthly Installment. It is the fixed amount you pay to the lender each month towards repayment of your loan..."
      }
    },
    {
      "@type": "Question",
      "name": "How is EMI calculated?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "EMI is calculated using the formula: EMI = P × r × (1+r)^n / ((1+r)^n - 1), where P is principal, r is monthly interest rate, and n is tenure in months."
      }
    }
  ]
}
```

#### HowTo Schema (for educational content)
```json
{
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How to Calculate Loan EMI",
  "description": "Step by step guide to calculate your loan EMI",
  "step": [
    {
      "@type": "HowToStep",
      "name": "Enter Principal Amount",
      "text": "Enter the total loan amount you want to borrow"
    },
    {
      "@type": "HowToStep",
      "name": "Enter Interest Rate",
      "text": "Enter the annual interest rate offered by the lender"
    }
  ]
}
```

#### Checklist
- [ ] Add WebApplication schema to all calculators
- [ ] Add FAQPage schema to pages with FAQs
- [ ] Add BreadcrumbList schema
- [ ] Add Organization schema on homepage
- [ ] Validate with Google Rich Results Test

### Sitemap

```typescript
// apps/web/app/sitemap.ts
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const calculators = [
    { url: '/financial/compound-interest', changeFrequency: 'monthly', priority: 0.8 },
    { url: '/financial/loan-emi', changeFrequency: 'monthly', priority: 0.9 },
    // ... all calculators
  ];

  return [
    { url: '/', changeFrequency: 'weekly', priority: 1.0 },
    ...calculators.map(calc => ({
      url: `https://calchub.com${calc.url}`,
      lastModified: new Date(),
      changeFrequency: calc.changeFrequency,
      priority: calc.priority,
    })),
  ];
}
```

#### Checklist
- [ ] Auto-generate sitemap.xml
- [ ] Include all calculator pages
- [ ] Include category pages
- [ ] Include static pages (about, privacy, etc.)
- [ ] Submit to Google Search Console

### Robots.txt

```
# apps/web/app/robots.ts
User-agent: *
Allow: /

Sitemap: https://calchub.com/sitemap.xml

# Block dashboard (authenticated pages)
Disallow: /dashboard
Disallow: /saved
Disallow: /settings
Disallow: /sign-in
Disallow: /sign-up
```

### Performance SEO

- [ ] Core Web Vitals optimization:
  - [ ] LCP < 2.5s
  - [ ] FID < 100ms
  - [ ] CLS < 0.1
- [ ] Image optimization (next/image)
- [ ] Font optimization (next/font)
- [ ] Code splitting
- [ ] Static generation where possible
- [ ] ISR for calculator pages

---

## Educational Content Structure

### Content Per Calculator Page

Each calculator page should include:

1. **H1 Title** (above calculator)
   - Primary keyword + "Calculator"
   - Example: "Loan EMI Calculator"

2. **Short Introduction** (above calculator)
   - 1-2 sentences explaining what the calculator does
   - Include primary keyword

3. **Educational Section** (below calculator)
   - 300-500 words of helpful content
   - H2 headings for structure
   - Natural keyword inclusion

4. **FAQ Section** (below educational)
   - 5-8 frequently asked questions
   - Schema markup for rich snippets

5. **Related Calculators** (bottom)
   - Internal linking to similar calculators

### Educational Content Template

```markdown
## What is [Calculator Name]?

[2-3 paragraph explanation of the concept. Include definition,
importance, and when someone would use this calculator.]

## How to Use This Calculator

[Step-by-step guide on using the calculator:]
1. Enter your [input 1]
2. Enter your [input 2]
3. Click Calculate
4. Review your results

## Understanding the Results

[Explain what each output means and how to interpret them.]

## [Calculator Name] Formula

[Show the mathematical formula with explanation of each variable.]

```
Formula: [formula]
Where:
- Variable 1 = explanation
- Variable 2 = explanation
```

## Tips for [Topic]

[3-5 practical tips related to the calculator's domain.]

## Frequently Asked Questions

### Q1: [Common question]?
[Comprehensive answer]

### Q2: [Common question]?
[Comprehensive answer]

[... 5-8 total FAQs]
```

### Content Checklist Per Calculator
- [ ] Introduction (100 words)
- [ ] "What is" section (150-200 words)
- [ ] "How to use" section (100 words)
- [ ] Formula explanation (100 words)
- [ ] Tips section (100 words)
- [ ] FAQ section (5-8 questions)
- [ ] Related calculators links

---

## Internal Linking Strategy

### Category Index Pages
- Link to all calculators in category
- Brief description of each
- Example: `/financial` links to all financial calculators

### Calculator Cross-Linking
- Each calculator links to 3-4 related calculators
- Use "Related Calculators" section
- Link naturally in educational content

### Breadcrumbs
```
Home > Financial > Loan EMI Calculator
```
- Implement on all calculator pages
- Include BreadcrumbList schema

### Footer Links
- Link to main categories
- Link to most popular calculators
- About, Privacy, Terms pages

---

## File Checklist

### Technical SEO
- [ ] `/apps/web/app/sitemap.ts`
- [ ] `/apps/web/app/robots.ts`
- [ ] `/apps/web/lib/seo.ts` (utility functions)
- [ ] `/apps/web/components/seo/json-ld.tsx`
- [ ] `/apps/web/components/seo/breadcrumbs.tsx`

### Content Files (MDX)
- [ ] `/apps/web/content/calculators/compound-interest.mdx`
- [ ] `/apps/web/content/calculators/loan-emi.mdx`
- [ ] `/apps/web/content/calculators/mortgage.mdx`
- [ ] `/apps/web/content/calculators/savings-goal.mdx`
- [ ] `/apps/web/content/calculators/npv.mdx`
- [ ] `/apps/web/content/calculators/purchasing-power.mdx`
- [ ] `/apps/web/content/calculators/sip.mdx`
- [ ] `/apps/web/content/calculators/lump-sum.mdx`
- [ ] `/apps/web/content/calculators/cagr.mdx`
- [ ] `/apps/web/content/calculators/dcf.mdx`
- [ ] `/apps/web/content/calculators/income-tax.mdx`
- [ ] `/apps/web/content/calculators/retirement.mdx`

### Components
- [ ] `/apps/web/components/calculator/educational-content.tsx`
- [ ] `/apps/web/components/calculator/faq-section.tsx`
- [ ] `/apps/web/components/calculator/related-calculators.tsx`
- [ ] `/apps/web/components/layout/breadcrumbs.tsx`

---

## SEO Verification

### Tools to Use
- [ ] Google Search Console
- [ ] Google Rich Results Test
- [ ] Lighthouse SEO audit
- [ ] Ahrefs/SEMrush (optional)

### Checklist
- [ ] All pages indexed
- [ ] No crawl errors
- [ ] Rich snippets appearing
- [ ] Core Web Vitals passing
- [ ] Mobile-friendly test passing

### Monitoring
- [ ] Set up Search Console
- [ ] Monitor impressions and clicks
- [ ] Track ranking for target keywords
- [ ] Monitor Core Web Vitals

---

## Target Keywords

### High Priority (MVP)
| Calculator | Primary Keyword | Secondary Keywords |
|------------|-----------------|-------------------|
| Compound Interest | compound interest calculator | interest calculator, future value calculator |
| Loan EMI | EMI calculator | loan EMI calculator, home loan EMI |
| Mortgage | mortgage calculator | home loan calculator, mortgage payment |
| SIP | SIP calculator | mutual fund SIP calculator, SIP returns |
| Income Tax | income tax calculator | tax calculator, salary tax calculator |
| Retirement | retirement calculator | retirement planning calculator |

### Content Keywords
- What is EMI
- How to calculate compound interest
- SIP vs lump sum
- How much do I need to retire
- Tax saving tips
