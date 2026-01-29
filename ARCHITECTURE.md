# Calculators App - Architecture & Implementation Plan

> A comprehensive web application for financial, investment, and utility calculators with multi-region support.

---

## Table of Contents

1. [Overview](#overview)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Regional Support](#regional-support)
5. [Calculator Categories](#calculator-categories)
6. [Database Schema](#database-schema)
7. [Authentication Flow](#authentication-flow)
8. [Implementation Phases](#implementation-phases)
9. [UI/UX Specifications](#uiux-specifications)
10. [SEO Strategy](#seo-strategy)
11. [API Design](#api-design)
12. [Testing Strategy](#testing-strategy)
13. [Deployment](#deployment)
14. [Environment Variables](#environment-variables)

---

## Overview

### Vision
Build a modern, accessible, and SEO-optimized calculators platform that serves users globally with localized experiences for financial planning, investment analysis, and everyday calculations.

### Key Features
- 50+ calculators across financial, investment, tax, and utility categories
- Multi-region support (US, India, UK, EU) with locale-aware formatting
- Anonymous usage with optional account creation
- Calculation history storage for authenticated users
- Dark/light mode with system preference detection
- Mobile-first responsive design
- Educational content for SEO optimization

### Design Goals
- Clean, extremely modern, responsive design
- Easy to use and navigate across all calculators
- Fast loading times (Lighthouse 90+)
- SEO friendly with structured data
- WCAG 2.1 AA accessible
- Performance optimized (Core Web Vitals)
- Mobile and desktop friendly

---

## Tech Stack

| Layer | Technology | Version | Purpose |
|-------|------------|---------|---------|
| **Monorepo** | Turborepo | latest | Workspace management, build orchestration |
| **Runtime** | Bun | latest | Package manager, runtime |
| **Frontend** | Next.js | latest | App Router, SSR/SSG, API routes |
| **UI Library** | Shadcn UI | Latest | Component primitives |
| **UI Primitives** | Radix UI | Latest | Accessible components |
| **Styling** | Tailwind CSS | latest | Utility-first CSS |
| **Language** | TypeScript | latest | Type safety |
| **Database** | Convex | latest | Real-time database, serverless functions |
| **Authentication** | Clerk | latest | User management, OAuth |
| **Charts** | Recharts | latest | Data visualization |
| **Icons** | Lucide React | latest | Icon library |
| **Deployment** | Vercel | - | Hosting, edge functions |

---

## Project Structure

```
calculators/
├── apps/
│   └── web/                              # Main Next.js application
│       ├── app/
│       │   ├── (marketing)/              # Public marketing pages
│       │   │   ├── page.tsx              # Landing page
│       │   │   ├── about/
│       │   │   ├── pricing/
│       │   │   └── contact/
│       │   │
│       │   ├── (calculators)/            # Calculator routes (public)
│       │   │   ├── layout.tsx            # Calculator layout with sidebar
│       │   │   ├── financial/
│       │   │   │   ├── page.tsx          # Financial category index
│       │   │   │   ├── compound-interest/
│       │   │   │   ├── loan-emi/
│       │   │   │   ├── mortgage/
│       │   │   │   └── savings-goal/
│       │   │   ├── investment/
│       │   │   │   ├── page.tsx
│       │   │   │   ├── sip/
│       │   │   │   ├── lump-sum/
│       │   │   │   ├── cagr/
│       │   │   │   └── retirement/
│       │   │   ├── tax/
│       │   │   │   ├── page.tsx
│       │   │   │   └── income-tax/
│       │   │   ├── business/
│       │   │   │   ├── page.tsx
│       │   │   │   ├── roi/
│       │   │   │   └── break-even/
│       │   │   └── utility/
│       │   │       ├── page.tsx
│       │   │       ├── percentage/
│       │   │       └── currency-converter/
│       │   │
│       │   ├── (dashboard)/              # Protected routes
│       │   │   ├── layout.tsx
│       │   │   ├── dashboard/
│       │   │   ├── saved/
│       │   │   └── settings/
│       │   │
│       │   ├── (auth)/                   # Auth pages
│       │   │   ├── sign-in/[[...sign-in]]/
│       │   │   └── sign-up/[[...sign-up]]/
│       │   │
│       │   ├── api/                      # API routes
│       │   │   └── webhooks/
│       │   │       └── clerk/
│       │   │
│       │   ├── layout.tsx                # Root layout
│       │   ├── globals.css
│       │   └── not-found.tsx
│       │
│       ├── components/
│       │   ├── calculator/               # Calculator-specific components
│       │   │   ├── calculator-card.tsx
│       │   │   ├── calculator-form.tsx
│       │   │   ├── result-display.tsx
│       │   │   ├── amortization-table.tsx
│       │   │   ├── educational-content.tsx
│       │   │   ├── faq-section.tsx
│       │   │   ├── related-calculators.tsx
│       │   │   └── share-button.tsx
│       │   │
│       │   ├── charts/                   # Chart components
│       │   │   ├── line-chart.tsx
│       │   │   ├── bar-chart.tsx
│       │   │   ├── pie-chart.tsx
│       │   │   └── area-chart.tsx
│       │   │
│       │   ├── layout/                   # Layout components
│       │   │   ├── header.tsx
│       │   │   ├── footer.tsx
│       │   │   ├── sidebar.tsx
│       │   │   └── mobile-nav.tsx
│       │   │
│       │   └── providers/                # Context providers
│       │       ├── theme-provider.tsx
│       │       ├── convex-provider.tsx
│       │       └── locale-provider.tsx
│       │
│       ├── contexts/
│       │   ├── SessionContext.tsx
│       │   ├── LocaleContext.tsx
│       │   └── ThemeContext.tsx
│       │
│       ├── hooks/
│       │   ├── useCalculator.ts
│       │   ├── useSavedCalculations.ts
│       │   ├── useLocale.ts
│       │   └── useMediaQuery.ts
│       │
│       ├── lib/
│       │   ├── utils.ts
│       │   └── seo.ts
│       │
│       ├── content/                      # MDX content for SEO
│       │   └── calculators/
│       │       ├── compound-interest.mdx
│       │       ├── loan-emi.mdx
│       │       └── ...
│       │
│       ├── middleware.ts
│       ├── next.config.ts
│       ├── tailwind.config.ts
│       ├── components.json
│       ├── tsconfig.json
│       └── package.json
│
├── packages/
│   ├── ui/                               # Shared UI components
│   │   ├── src/
│   │   │   ├── components/               # Shadcn UI components
│   │   │   │   ├── button.tsx
│   │   │   │   ├── input.tsx
│   │   │   │   ├── card.tsx
│   │   │   │   ├── slider.tsx
│   │   │   │   ├── tabs.tsx
│   │   │   │   ├── select.tsx
│   │   │   │   ├── dialog.tsx
│   │   │   │   ├── accordion.tsx
│   │   │   │   ├── tooltip.tsx
│   │   │   │   └── ...
│   │   │   ├── hooks/
│   │   │   ├── lib/
│   │   │   │   └── utils.ts
│   │   │   └── styles/
│   │   │       └── globals.css
│   │   ├── components.json
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   ├── calculator-core/                  # Pure calculation logic
│   │   ├── src/
│   │   │   ├── financial/
│   │   │   │   ├── compound-interest.ts
│   │   │   │   ├── simple-interest.ts
│   │   │   │   ├── loan-emi.ts
│   │   │   │   ├── mortgage.ts
│   │   │   │   ├── savings-goal.ts
│   │   │   │   ├── credit-card-payoff.ts
│   │   │   │   └── index.ts
│   │   │   │
│   │   │   ├── investment/
│   │   │   │   ├── sip.ts
│   │   │   │   ├── lump-sum.ts
│   │   │   │   ├── cagr.ts
│   │   │   │   ├── retirement.ts
│   │   │   │   ├── stock-returns.ts
│   │   │   │   ├── dividend-yield.ts
│   │   │   │   └── index.ts
│   │   │   │
│   │   │   ├── tax/
│   │   │   │   ├── income-tax/
│   │   │   │   │   ├── us.ts
│   │   │   │   │   ├── india.ts
│   │   │   │   │   ├── uk.ts
│   │   │   │   │   └── index.ts
│   │   │   │   ├── capital-gains.ts
│   │   │   │   └── index.ts
│   │   │   │
│   │   │   ├── business/
│   │   │   │   ├── roi.ts
│   │   │   │   ├── break-even.ts
│   │   │   │   ├── profit-margin.ts
│   │   │   │   └── index.ts
│   │   │   │
│   │   │   ├── utility/
│   │   │   │   ├── percentage.ts
│   │   │   │   ├── currency-converter.ts
│   │   │   │   ├── age.ts
│   │   │   │   ├── date-difference.ts
│   │   │   │   └── index.ts
│   │   │   │
│   │   │   ├── types/
│   │   │   │   ├── calculator.types.ts
│   │   │   │   ├── result.types.ts
│   │   │   │   └── index.ts
│   │   │   │
│   │   │   └── index.ts
│   │   │
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   ├── backend/                          # Convex backend
│   │   ├── convex/
│   │   │   ├── _generated/               # Auto-generated
│   │   │   ├── schema.ts                 # Database schema
│   │   │   ├── auth.config.ts            # Clerk config
│   │   │   ├── users.ts                  # User mutations/queries
│   │   │   ├── preferences.ts            # User preferences
│   │   │   ├── calculations.ts           # Saved calculations
│   │   │   ├── anonymousCalculations.ts  # Anonymous storage
│   │   │   ├── http.ts                   # Webhook handlers
│   │   │   ├── crons.ts                  # Scheduled jobs
│   │   │   └── lib/
│   │   │       └── auth.ts               # Auth helpers
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   ├── utils/                            # Shared utilities
│   │   ├── src/
│   │   │   ├── formatters/
│   │   │   │   ├── currency.ts           # Multi-currency formatting
│   │   │   │   ├── number.ts             # Number formatting
│   │   │   │   ├── date.ts               # Date formatting
│   │   │   │   └── locale.ts             # Locale utilities
│   │   │   ├── validators/
│   │   │   │   └── input.ts
│   │   │   ├── constants/
│   │   │   │   ├── regions.ts
│   │   │   │   ├── currencies.ts
│   │   │   │   └── calculator-metadata.ts
│   │   │   └── index.ts
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   ├── typescript-config/                # Shared TS configs
│   │   ├── base.json
│   │   ├── nextjs.json
│   │   ├── react-library.json
│   │   └── package.json
│   │
│   └── eslint-config/                    # Shared ESLint configs
│       ├── base.js
│       ├── next.js
│       ├── react.js
│       └── package.json
│
├── turbo.json                            # Turborepo config
├── package.json                          # Root workspace config
├── bun.lockb                             # Bun lockfile
├── .gitignore
├── .env.example
├── .prettierrc
├── README.md
├── ARCHITECTURE.md                       # This file
└── vercel.json
```

---

## Regional Support

### Supported Regions

| Region | Currency | Locale | Tax System | Retirement Accounts |
|--------|----------|--------|------------|---------------------|
| United States | USD ($) | en-US | Federal + State | 401(k), IRA, Roth |
| India | INR (₹) | en-IN | Old/New Regime | PPF, NPS, EPF |
| United Kingdom | GBP (£) | en-GB | PAYE, NI | ISA, SIPP |
| European Union | EUR (€) | varies | VAT-based | Country-specific |

### Implementation

```typescript
// packages/utils/src/constants/regions.ts
export const SUPPORTED_REGIONS = {
  US: {
    code: 'US',
    name: 'United States',
    currency: 'USD',
    currencySymbol: '$',
    locale: 'en-US',
    numberFormat: {
      decimal: '.',
      thousand: ',',
    },
    taxSystem: 'federal-state',
  },
  IN: {
    code: 'IN',
    name: 'India',
    currency: 'INR',
    currencySymbol: '₹',
    locale: 'en-IN',
    numberFormat: {
      decimal: '.',
      thousand: ',',
      lakhs: true, // Indian numbering system
    },
    taxSystem: 'old-new-regime',
  },
  // ... UK, EU
} as const;
```

### Region Detection Flow

```
1. Check user preference (authenticated users)
         ↓
2. Check localStorage (returning visitors)
         ↓
3. Check browser locale (navigator.language)
         ↓
4. Default to US
5. Manual selection of country from a dropdown to override the default
```

---

## Calculator Categories

### Phase 0: Foundation (User flow both anonymously and authenticated, overall layout, ui/ux etc + 1 Calculator (Financial: Future Value of money))

**Tasks:**
1. Initialize Turborepo monorepo with Bun
2. Set up latest version of Next.js app with App Router
3. Configure latest version of Shadcn UI with fuchsia theme preset
4. Set up latest version of Convex backend with schema
5. Integrate latest version of Clerk authentication
6. Create base layout with dark/light mode toggle
7. Set up latest version of ESLint, Prettier, TypeScript configs
8. Layout + UI/UX for the foundation calculator (Financial: Future Value of money)


### Phase 1: MVP (10 Calculators)

#### Financial (4)

| Calculator | Description | Key Inputs | Key Outputs |
|------------|-------------|------------|-------------|
| **Compound Interest** | Future value with compounding | Principal, rate, time, frequency | Future value, interest earned, growth chart |
| **Loan EMI** | Monthly installment calculation | Principal, rate, tenure | EMI, total interest, amortization schedule |
| **Mortgage** | Home loan payment breakdown | Price, down payment, rate, term | Monthly payment, total cost, equity chart |
| **Savings Goal** | Savings needed for a goal | Target, timeline, rate | Monthly savings, milestone dates |
| **Net Present Value** | Present value of a future cash flow | Cash flow, discount rate, years | Present value, net present value |
| **Future Purchasing Power** | Future value of today's money | Today's value, inflation rate, years | Future value, purchasing power |


#### Investment (4)

| Calculator | Description | Key Inputs | Key Outputs |
|------------|-------------|------------|-------------|
| **SIP** | Systematic investment growth | Monthly amount, rate, years | Maturity value, wealth gained, growth chart |
| **Lump Sum** | One-time investment growth | Amount, rate, years | Future value, CAGR, year-by-year breakdown |
| **CAGR** | Annualized growth rate | Start value, end value, years | CAGR %, absolute return |
| **DCF Calculator** | Discounted Cash Flow Calculator | Cash flow, discount rate, years | Present value, net present value |

#### Tax (1)

| Calculator | Description | Key Inputs | Key Outputs |
|------------|-------------|------------|-------------|
| **Income Tax** | Tax liability estimation | Income, deductions, region | Tax amount, effective rate, breakdown |

#### Retirement (1)

| Calculator | Description | Key Inputs | Key Outputs |
|------------|-------------|------------|-------------|
| **Retirement Savings** | Retirement readiness | Current age/savings, goal | Projected corpus, shortfall, timeline |

#### Utility (1)

| Calculator | Description | Key Inputs | Key Outputs |
|------------|-------------|------------|-------------|
| **Percentage** | Percentage calculations | Values, operation type | Result, formula explanation |

### Phase 2: Expansion (8 Calculators)

- Credit Card Payoff
- Debt Snowball/Avalanche
- Home Affordability
- ROI Calculator
- Break-Even Analysis
- Stock Returns
- Net Worth
- Currency Converter

### Phase 3: Region-Specific (10 Calculators)

- 401(k) Calculator (US)
- PPF Calculator (India)
- NPS Calculator (India)
- ISA Calculator (UK)
- Capital Gains Tax
- GST Calculator (India)
- VAT Calculator (EU/UK)
- Rent vs Buy
- FIRE Calculator
- Social Security (US)

### Phase 4: Full Suite (20+ Calculators)

- Health: BMI, Calorie, Body Fat
- Business: Profit Margin, Startup Runway, Payback Period
- Utility: Age, Date Difference, Unit Converter, Tip Calculator

---

## Database Schema

```typescript
// packages/backend/convex/schema.ts
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // ============================================
  // USERS
  // ============================================
  users: defineTable({
    // Clerk integration
    clerkId: v.string(),
    email: v.string(),
    name: v.optional(v.string()),
    imageUrl: v.optional(v.string()),

    // Timestamps
    createdAt: v.number(),
    updatedAt: v.number(),
    deletedAt: v.optional(v.number()), // Soft delete
  })
    .index("by_clerk_id", ["clerkId"])
    .index("by_email", ["email"]),

  // ============================================
  // USER PREFERENCES
  // ============================================
  userPreferences: defineTable({
    userId: v.id("users"),

    // Display preferences
    theme: v.union(
      v.literal("light"),
      v.literal("dark"),
      v.literal("system")
    ),

    // Regional preferences
    region: v.optional(v.string()),        // "US", "IN", "UK", "EU"
    defaultCurrency: v.optional(v.string()), // "USD", "INR", "GBP", "EUR"
    locale: v.optional(v.string()),        // "en-US", "en-IN", etc.

    // Calculator defaults
    calculatorDefaults: v.optional(v.object({
      interestRate: v.optional(v.number()),
      compoundingFrequency: v.optional(v.string()),
      inflationRate: v.optional(v.number()),
      retirementAge: v.optional(v.number()),
    })),

    // Notification preferences
    emailNotifications: v.optional(v.boolean()),

    // Timestamps
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_user_id", ["userId"]),

  // ============================================
  // SAVED CALCULATIONS
  // ============================================
  savedCalculations: defineTable({
    userId: v.id("users"),

    // Calculator identification
    calculatorType: v.string(),     // "compound_interest", "loan_emi"
    calculatorCategory: v.string(), // "financial", "investment"

    // Calculation data
    name: v.string(),               // User-provided name
    description: v.optional(v.string()),
    inputs: v.any(),                // JSON of input parameters
    results: v.any(),               // JSON of calculation results

    // Organization
    isFavorite: v.boolean(),
    tags: v.optional(v.array(v.string())),

    // Regional context
    region: v.optional(v.string()),
    currency: v.optional(v.string()),

    // Timestamps
    calculatedAt: v.number(),       // When calculation was performed
    createdAt: v.number(),          // When saved
    updatedAt: v.number(),
    deletedAt: v.optional(v.number()), // Soft delete
  })
    .index("by_user_id", ["userId"])
    .index("by_user_and_type", ["userId", "calculatorType"])
    .index("by_user_and_category", ["userId", "calculatorCategory"])
    .index("by_user_and_favorite", ["userId", "isFavorite"])
    .index("by_user_created", ["userId", "createdAt"]),

  // ============================================
  // ANONYMOUS CALCULATIONS
  // ============================================
  anonymousCalculations: defineTable({
    sessionId: v.string(),          // Browser-generated UUID

    // Calculator identification
    calculatorType: v.string(),
    calculatorCategory: v.string(),

    // Calculation data
    inputs: v.any(),
    results: v.any(),

    // Timestamps
    calculatedAt: v.number(),
    createdAt: v.number(),
    expiresAt: v.number(),          // 30 days from creation
  })
    .index("by_session_id", ["sessionId"])
    .index("by_expires_at", ["expiresAt"]),

  // ============================================
  // CALCULATOR METADATA (Optional - for CMS)
  // ============================================
  calculatorMetadata: defineTable({
    slug: v.string(),               // URL slug
    category: v.string(),
    name: v.string(),
    description: v.string(),
    shortDescription: v.string(),
    keywords: v.array(v.string()),
    icon: v.string(),
    order: v.number(),
    isActive: v.boolean(),
    supportedRegions: v.array(v.string()),
  })
    .index("by_slug", ["slug"])
    .index("by_category", ["category"]),
});
```

---

## Authentication Flow

### Access Levels

| User Type | Calculator Access | Save Feature | History | Preferences |
|-----------|-------------------|--------------|---------|-------------|
| Anonymous | Full | Temporary (30 days) | Session-based | localStorage |
| Authenticated | Full | Permanent | Full history | Synced |

### Clerk Middleware Configuration

```typescript
// apps/web/middleware.ts
import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';

const isProtectedRoute = createRouteMatcher([
  '/dashboard(.*)',
  '/saved(.*)',
  '/settings(.*)',
]);

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
};
```

### Anonymous to Authenticated Migration

```
User uses calculators anonymously
         │
         ▼
Calculations stored with sessionId (UUID in localStorage)
         │
         ▼
User signs up/in via Clerk
         │
         ▼
Migration banner shown: "You have X saved calculations"
         │
         ▼
User clicks "Save to Account"
         │
         ▼
Server: Move anonymousCalculations → savedCalculations
         │
         ▼
Generate new sessionId, show success message
```

---

## Implementation Phases

### Phase 1: Foundation (Week 1)

**Goal:** Set up the monorepo structure and core infrastructure.

**Tasks:**
1. Initialize Turborepo monorepo with Bun
2. Set up Next.js 15 app with App Router
3. Configure Shadcn UI with fuchsia theme preset
4. Set up Convex backend with schema
5. Integrate Clerk authentication
6. Create base layout with dark/light mode toggle
7. Set up ESLint, Prettier, TypeScript configs

**Key Files:**
```
package.json (root)
turbo.json
apps/web/package.json
apps/web/app/layout.tsx
apps/web/middleware.ts
packages/backend/convex/schema.ts
packages/ui/package.json
packages/ui/components.json
```

**Verification:**
- [ ] `bun install` completes successfully
- [ ] `bun dev` starts all services
- [ ] Clerk sign-up/sign-in works
- [ ] Dark/light mode toggle functions
- [ ] Convex dashboard shows schema

---

### Phase 2: Core UI & Shared Logic (Week 2)

**Goal:** Build reusable components and calculator logic.

**Tasks:**
1. Create calculator-core package with first 5 formulas
2. Build shared calculator UI components
3. Implement `useCalculator` hook
4. Create chart components (Line, Bar, Pie)
5. Build amortization table component
6. Implement locale/currency formatting utilities
7. Create LocaleContext with region selector

**Key Files:**
```
packages/calculator-core/src/financial/compound-interest.ts
packages/calculator-core/src/financial/loan-emi.ts
packages/calculator-core/src/investment/sip.ts
packages/ui/src/components/input.tsx
packages/ui/src/components/card.tsx
apps/web/components/calculator/calculator-card.tsx
apps/web/components/calculator/result-display.tsx
apps/web/hooks/useCalculator.ts
apps/web/contexts/LocaleContext.tsx
packages/utils/src/formatters/currency.ts
```

**Verification:**
- [ ] Calculator formulas return correct values
- [ ] UI components render correctly
- [ ] Charts display data properly
- [ ] Currency formatting works for USD, INR, GBP, EUR

---

### Phase 3: MVP Calculators (Weeks 3-4)

**Goal:** Implement all 10 MVP calculators with full functionality.

**Tasks:**
1. Build calculator page template
2. Implement 10 MVP calculators
3. Add SEO metadata and JSON-LD structured data
4. Create calculator category index pages
5. Write educational content (MDX) for each calculator
6. Implement FAQ accordion sections
7. Add related calculators component
8. Implement share functionality

**Key Files:**
```
apps/web/app/(calculators)/layout.tsx
apps/web/app/(calculators)/financial/compound-interest/page.tsx
apps/web/app/(calculators)/financial/loan-emi/page.tsx
apps/web/app/(calculators)/financial/mortgage/page.tsx
apps/web/app/(calculators)/financial/savings-goal/page.tsx
apps/web/app/(calculators)/investment/sip/page.tsx
apps/web/app/(calculators)/investment/lump-sum/page.tsx
apps/web/app/(calculators)/investment/cagr/page.tsx
apps/web/app/(calculators)/tax/income-tax/page.tsx
apps/web/app/(calculators)/investment/retirement/page.tsx
apps/web/app/(calculators)/utility/percentage/page.tsx
apps/web/components/calculator/educational-content.tsx
apps/web/components/calculator/faq-section.tsx
apps/web/content/calculators/*.mdx
```

**Verification:**
- [ ] All 10 calculators produce correct results
- [ ] Mobile responsive on all screen sizes
- [ ] SEO metadata renders in page source
- [ ] Educational content displays below calculator
- [ ] FAQ accordions work correctly
- [ ] Share links generate correctly

---

### Phase 4: User Features (Week 5)

**Goal:** Implement authenticated user features.

**Tasks:**
1. Build save calculation flow
2. Create user dashboard with calculation history
3. Implement favorites functionality
4. Build settings page with preferences
5. Implement anonymous → authenticated migration
6. Add calculation comparison feature
7. Implement PDF/CSV export

**Key Files:**
```
apps/web/app/(dashboard)/dashboard/page.tsx
apps/web/app/(dashboard)/saved/page.tsx
apps/web/app/(dashboard)/settings/page.tsx
packages/backend/convex/calculations.ts
packages/backend/convex/preferences.ts
packages/backend/convex/anonymousCalculations.ts
apps/web/contexts/SessionContext.tsx
apps/web/components/calculator/save-dialog.tsx
apps/web/components/dashboard/history-list.tsx
```

**Verification:**
- [ ] Save calculation works for authenticated users
- [ ] Dashboard shows calculation history
- [ ] Favorites toggle works
- [ ] Settings persist across sessions
- [ ] Anonymous calculations migrate on sign-up
- [ ] Export produces valid PDF/CSV

---

### Phase 5: Polish & Deploy (Week 6)

**Goal:** Optimize and deploy to production.

**Tasks:**
1. Performance optimization (ISR, lazy loading)
2. Accessibility audit (WAVE, axe)
3. Mobile testing on real devices
4. SEO optimization (sitemap, robots.txt)
5. Set up Convex production environment
6. Deploy to Vercel
7. Configure custom domain
8. Set up monitoring (Vercel Analytics, Sentry)

**Key Files:**
```
apps/web/next.config.ts (caching, ISR)
apps/web/app/sitemap.ts
apps/web/app/robots.ts
vercel.json
.env.production
```

**Verification:**
- [ ] Lighthouse scores: Performance 90+, Accessibility 90+, SEO 90+
- [ ] Core Web Vitals pass
- [ ] All routes work in production
- [ ] Convex functions execute correctly
- [ ] No console errors in production

---

## UI/UX Specifications

### Calculator Page Layout

```
┌─────────────────────────────────────────────────────────────┐
│  Header: Logo | Nav | [Region ▼] | [Theme] | [Sign In]      │
├─────────────────────────────────────────────────────────────┤
│  Breadcrumb: Home > Financial > EMI Calculator              │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────────────────┐  ┌───────────────────────────┐ │
│  │                         │  │                           │ │
│  │    INPUT FORM           │  │    RESULTS                │ │
│  │                         │  │                           │ │
│  │    Loan Amount          │  │    Monthly EMI            │ │
│  │    [____________]       │  │    ₹ 45,685               │ │
│  │                         │  │                           │ │
│  │    Interest Rate (%)    │  │    Total Interest         │ │
│  │    [____________]       │  │    ₹ 5,48,220             │ │
│  │                         │  │                           │ │
│  │    Tenure (Years)       │  │    Total Payment          │ │
│  │    [______●______]      │  │    ₹ 25,48,220            │ │
│  │                         │  │                           │ │
│  │    [  Calculate  ]      │  │    [Save] [Share] [Print] │ │
│  │                         │  │                           │ │
│  └─────────────────────────┘  └───────────────────────────┘ │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐│
│  │  VISUALIZATION                                          ││
│  │  [Tabs: Chart | Amortization Schedule]                  ││
│  │                                                         ││
│  │  📈 Payment Breakdown Pie Chart                         ││
│  │  📊 Principal vs Interest Over Time                     ││
│  │                                                         ││
│  └─────────────────────────────────────────────────────────┘│
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ## What is EMI?                                            │
│                                                             │
│  EMI stands for Equated Monthly Installment. It is the      │
│  fixed amount you pay to the lender each month...           │
│                                                             │
│  ## How is EMI Calculated?                                  │
│                                                             │
│  The EMI formula is: EMI = P × r × (1+r)^n / ((1+r)^n - 1)  │
│  Where P = Principal, r = monthly rate, n = tenure...       │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ## Frequently Asked Questions                              │
│                                                             │
│  ▸ What factors affect my EMI amount?                       │
│  ▸ Can I prepay my loan to reduce EMI?                      │
│  ▸ Should I choose fixed or floating rate?                  │
│  ▸ How does tenure affect total interest?                   │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Related Calculators                                        │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐           │
│  │Mortgage │ │Compound │ │   SIP   │ │  Home   │           │
│  │  Calc   │ │Interest │ │  Calc   │ │Affordab.│           │
│  └─────────┘ └─────────┘ └─────────┘ └─────────┘           │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  Footer: Links | Privacy | Terms | © 2025                   │
└─────────────────────────────────────────────────────────────┘
```

### Responsive Breakpoints

| Breakpoint | Width | Layout |
|------------|-------|--------|
| Mobile | < 640px | Single column, stacked |
| Tablet | 640-1024px | Two columns |
| Desktop | > 1024px | Two columns with sidebar |

### Color Theme (Fuchsia Accent)

```css
/* Light Mode */
--background: 0 0% 100%;
--foreground: 240 10% 3.9%;
--primary: 292 91% 73%;        /* Fuchsia */
--primary-foreground: 0 0% 100%;

/* Dark Mode */
--background: 240 10% 3.9%;
--foreground: 0 0% 98%;
--primary: 292 91% 73%;
--primary-foreground: 0 0% 100%;
```

---

## SEO Strategy

### On-Page SEO

Each calculator page includes:

1. **Title Tag**: `{Calculator Name} Calculator - Free Online Tool | CalcHub`
2. **Meta Description**: 150-160 char description with CTA
3. **H1**: `{Calculator Name} Calculator`
4. **H2s**: "How to Use", "Formula", "FAQs"
5. **Internal Links**: Related calculators, category pages

### Structured Data (JSON-LD)

```json
{
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "EMI Calculator",
  "description": "Calculate your loan EMI instantly",
  "applicationCategory": "FinanceApplication",
  "operatingSystem": "Any",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  }
}
```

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
        "text": "EMI stands for Equated Monthly Installment..."
      }
    }
  ]
}
```

### Technical SEO

- **Sitemap**: Auto-generated at `/sitemap.xml`
- **Robots.txt**: Allow all crawlers
- **Canonical URLs**: Self-referencing canonicals
- **Open Graph**: Image, title, description for social sharing
- **Performance**: Core Web Vitals optimization

---

## API Design

### Convex Mutations

```typescript
// Save a calculation (authenticated)
saveCalculation({
  calculatorType: "loan_emi",
  calculatorCategory: "financial",
  name: "Home Loan Scenario 1",
  inputs: { principal: 2000000, rate: 8.5, tenure: 20 },
  results: { emi: 17356, totalInterest: 2165440 },
})

// Save anonymous calculation
saveAnonymousCalculation({
  sessionId: "uuid-v4",
  calculatorType: "loan_emi",
  calculatorCategory: "financial",
  inputs: { ... },
  results: { ... },
})

// Migrate anonymous to account
migrateAnonymousCalculations({
  sessionId: "uuid-v4",
})
```

### Convex Queries

```typescript
// Get user's saved calculations
getSavedCalculations({
  calculatorType?: "loan_emi",
  calculatorCategory?: "financial",
  favoritesOnly?: true,
  limit?: 20,
})

// Get user preferences
getUserPreferences()

// Get anonymous calculations
getAnonymousCalculations({ sessionId: "uuid-v4" })
```

---

## Testing Strategy

### Unit Tests (Vitest)

```typescript
// packages/calculator-core/__tests__/financial/loan-emi.test.ts
describe('Loan EMI Calculator', () => {
  it('calculates EMI correctly', () => {
    const result = calculateEMI({
      principal: 1000000,
      annualRate: 10,
      tenureYears: 10,
    });
    expect(result.emi).toBeCloseTo(13215, 0);
  });
});
```

### E2E Tests (Playwright)

```typescript
// apps/web/e2e/calculators/loan-emi.spec.ts
test('EMI calculator flow', async ({ page }) => {
  await page.goto('/financial/loan-emi');
  await page.fill('[name="principal"]', '1000000');
  await page.fill('[name="rate"]', '10');
  await page.fill('[name="tenure"]', '10');
  await page.click('button:has-text("Calculate")');
  await expect(page.locator('.result-emi')).toContainText('13,215');
});
```

### Accessibility Tests

- WAVE browser extension
- axe DevTools
- Keyboard navigation testing
- Screen reader testing (VoiceOver, NVDA)

---

## Deployment

### Vercel Configuration

```json
// vercel.json
{
  "buildCommand": "cd ../../packages/backend && npx convex deploy --cmd 'cd ../../apps/web && bun run build'",
  "installCommand": "cd ../.. && bun install",
  "framework": "nextjs"
}
```

### Environment Setup

1. Create Convex project at convex.dev
2. Create Clerk application at clerk.com
3. Connect GitHub repo to Vercel
4. Add environment variables in Vercel dashboard
5. Deploy

### Domain Setup

1. Add custom domain in Vercel
2. Configure DNS records
3. Enable HTTPS (automatic)

---

## Environment Variables

```env
# ============================================
# CONVEX
# ============================================
CONVEX_DEPLOYMENT=dev:your-deployment-name
NEXT_PUBLIC_CONVEX_URL=https://your-deployment.convex.cloud

# ============================================
# CLERK
# ============================================
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
CLERK_WEBHOOK_SECRET=whsec_...

# JWT issuer for Convex auth
CLERK_JWT_ISSUER_DOMAIN=https://your-clerk-domain.clerk.accounts.dev

# ============================================
# CLERK URLS
# ============================================
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/

# ============================================
# APP
# ============================================
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

---

## Commands Reference

```bash
# ============================================
# SETUP
# ============================================
bun install                    # Install all dependencies

# ============================================
# DEVELOPMENT
# ============================================
bun dev                        # Start all services (Turbo)
bun dev --filter web           # Start only web app
bunx convex dev                # Start Convex dev server (separate terminal)

# ============================================
# BUILD
# ============================================
bun run build                  # Build all packages
bun run build --filter web     # Build only web app

# ============================================
# QUALITY
# ============================================
bun run lint                   # Lint all packages
bun run lint:fix               # Fix lint issues
bun run type-check             # TypeScript check
bun run format                 # Prettier format

# ============================================
# TESTING
# ============================================
bun run test                   # Run all tests
bun run test:unit              # Run unit tests
bun run test:e2e               # Run E2E tests

# ============================================
# CONVEX
# ============================================
bunx convex dev                # Development mode
bunx convex deploy             # Deploy to production
bunx convex dashboard          # Open Convex dashboard

# ============================================
# SHADCN UI
# ============================================
bunx --bun shadcn@latest add button  # Add component (run in apps/web)
```

---

## Critical Files Summary

| File | Purpose |
|------|---------|
| `turbo.json` | Monorepo task orchestration |
| `apps/web/middleware.ts` | Clerk authentication middleware |
| `packages/backend/convex/schema.ts` | Database schema definition |
| `packages/calculator-core/src/` | Pure calculation logic (testable) |
| `packages/ui/src/components/` | Shadcn UI components |
| `apps/web/hooks/useCalculator.ts` | Calculator state management hook |
| `apps/web/contexts/LocaleContext.tsx` | Region/currency provider |
| `apps/web/contexts/SessionContext.tsx` | Anonymous session management |
| `packages/utils/src/formatters/currency.ts` | Multi-currency formatting |
| `apps/web/components/calculator/educational-content.tsx` | SEO content component |
| `apps/web/components/calculator/faq-section.tsx` | FAQ accordion component |

---

## Next Steps

1. Review and approve this architecture document
2. Set up accounts (Convex, Clerk, Vercel)
3. Initialize the monorepo structure
4. Begin Phase 1 implementation

---

*Last Updated: January 2025*
