# Feature: Foundation Setup

> **Priority:** Phase 0 (Must complete first)
> **Dependencies:** None
> **Estimated Scope:** Core infrastructure for entire application

---

## Goal

Set up the complete monorepo infrastructure, core packages, base layout, and a working foundation calculator (Future Value of Money) that demonstrates the full user flow for both anonymous and authenticated users.

---

## Success Criteria

- Turborepo monorepo is initialized with all packages
- Next.js app runs with App Router
- Shadcn UI components are available with this command (bunx --bun shadcn@latest create --preset "https://ui.shadcn.com/init?base=radix&style=vega&baseColor=neutral&theme=fuchsia&iconLibrary=lucide&font=noto-sans&menuAccent=subtle&menuColor=default&radius=default&template=next" --template next)
- Convex backend is connected with schema deployed
- Clerk authentication works (sign up, sign in, sign out)
- Dark/light mode toggle functions correctly
- One complete calculator (Future Value of Money) demonstrates the full flow
- Both anonymous and authenticated user journeys work end-to-end

---

## Feature Checklist

### 1. Monorepo Initialization

- [ ] Initialize root `package.json` with Bun workspaces
- [ ] Create `turbo.json` with task definitions (dev, build, lint, type-check)
- [ ] Set up workspace structure:
  - [ ] `apps/web` - Next.js application
  - [ ] `packages/ui` - Shared UI components
  - [ ] `packages/calculator-core` - Calculation logic
  - [ ] `packages/backend` - Convex backend
  - [ ] `packages/utils` - Shared utilities
  - [ ] `packages/typescript-config` - Shared TS configs
  - [ ] `packages/eslint-config` - Shared ESLint configs
- [ ] Verify `bun install` works from root
- [ ] Verify `bun dev` starts all services

### 2. Next.js Application Setup

- [ ] Initialize Next.js with App Router in `apps/web`
- [ ] Configure `next.config.ts` with:
  - [ ] Turbopack for development
  - [ ] Image optimization
  - [ ] Transpile packages from monorepo
- [ ] Set up path aliases (`@/` for app, `@workspace/` for packages)
- [ ] Create root `layout.tsx` with providers
- [ ] Create `not-found.tsx` page
- [ ] Create `error.tsx` error boundary
- [ ] Create `loading.tsx` loading state

### 3. Shadcn UI Configuration

- [ ] Initialize Shadcn UI in `packages/ui`
- [ ] Configure with fuchsia theme preset
- [ ] Set up `components.json` with proper aliases
- [ ] Install base components:
  - [ ] Button
  - [ ] Input
  - [ ] Card
  - [ ] Label
  - [ ] Select
  - [ ] Slider
  - [ ] Tabs
  - [ ] Dialog
  - [ ] Dropdown Menu
  - [ ] Tooltip
  - [ ] Accordion (for FAQs)
- [ ] Create `globals.css` with CSS variables for theming
- [ ] Export components from package

### 4. Tailwind CSS Setup

- [ ] Configure Tailwind in `apps/web`
- [ ] Set up content paths for monorepo packages
- [ ] Configure theme extensions (colors, fonts)
- [ ] Add custom animations if needed
- [ ] Verify styles work across packages

### 5. TypeScript Configuration

- [ ] Create base `tsconfig.json` in `packages/typescript-config`
- [ ] Create Next.js specific config
- [ ] Create React library config
- [ ] Configure strict mode
- [ ] Set up path aliases
- [ ] Verify type-checking works across packages

### 6. ESLint & Prettier

- [ ] Create base ESLint config in `packages/eslint-config`
- [ ] Create Next.js specific config
- [ ] Configure Prettier with `.prettierrc`
- [ ] Add lint scripts to root `package.json`
- [ ] Verify `bun run lint` works
- [ ] Verify `bun run format` works

### 7. Convex Backend Setup

- [ ] Initialize Convex in `packages/backend`
- [ ] Create database schema (`schema.ts`):
  - [ ] `users` table
  - [ ] `userPreferences` table
  - [ ] `savedCalculations` table
  - [ ] `anonymousCalculations` table
- [ ] Configure Clerk auth (`auth.config.ts`)
- [ ] Create user management functions (`users.ts`)
- [ ] Create preferences functions (`preferences.ts`)
- [ ] Create calculations functions (`calculations.ts`)
- [ ] Create anonymous calculations functions (`anonymousCalculations.ts`)
- [ ] Set up HTTP routes for webhooks (`http.ts`)
- [ ] Deploy schema to Convex
- [ ] Verify Convex dashboard shows tables

### 8. Clerk Authentication

- [ ] Create Clerk application
- [ ] Configure social providers (Google, GitHub - optional)
- [ ] Set up `middleware.ts` with protected routes
- [ ] Create `(auth)` route group:
  - [ ] `sign-in/[[...sign-in]]/page.tsx`
  - [ ] `sign-up/[[...sign-up]]/page.tsx`
- [ ] Create Convex provider with Clerk integration
- [ ] Set up webhook endpoint for user sync
- [ ] Configure redirect URLs
- [ ] Test sign up flow
- [ ] Test sign in flow
- [ ] Test sign out flow
- [ ] Verify user syncs to Convex

### 9. Theme System (Dark/Light Mode)

- [ ] Create `ThemeProvider` component
- [ ] Implement system preference detection
- [ ] Add theme toggle to header
- [ ] Persist preference to localStorage (anonymous)
- [ ] Sync preference to Convex (authenticated)
- [ ] Apply theme class to `<html>` element
- [ ] Verify all components respect theme

### 10. Base Layout

- [ ] Create `Header` component:
  - [ ] Logo
  - [ ] Navigation links
  - [ ] Region/country selector dropdown
  - [ ] Theme toggle
  - [ ] Sign in/up buttons (anonymous)
  - [ ] User menu (authenticated)
- [ ] Create `Footer` component:
  - [ ] Navigation links
  - [ ] Social links (optional)
  - [ ] Copyright
- [ ] Create `Sidebar` component for calculator navigation
- [ ] Create `MobileNav` component for responsive menu
- [ ] Implement responsive layout (mobile-first)
- [ ] Create calculator layout wrapper

### 11. Locale/Region System

- [ ] Create `LocaleContext` provider
- [ ] Implement region detection flow:
  - [ ] Check user preference (authenticated)
  - [ ] Check localStorage (returning visitor)
  - [ ] Check browser locale
  - [ ] Default to US
- [ ] Create region selector dropdown
- [ ] Create currency formatting utilities (`packages/utils`)
- [ ] Create number formatting utilities
- [ ] Support regions: US, India, UK, EU
- [ ] Persist selection to localStorage/Convex

### 12. Session Management (Anonymous Users)

- [ ] Create `SessionContext` provider
- [ ] Generate UUID for anonymous sessions
- [ ] Store sessionId in localStorage
- [ ] Create functions to save anonymous calculations
- [ ] Set up 30-day expiration for anonymous data
- [ ] Create migration flow (anonymous → authenticated)
- [ ] Show migration banner on sign-in

### 13. Foundation Calculator: Future Value of Money

- [ ] Create calculation logic in `packages/calculator-core`:
  ```typescript
  // Inputs: principal, rate, time, compoundingFrequency
  // Outputs: futureValue, totalInterest, yearByYearBreakdown
  ```
- [ ] Create calculator page at `/financial/future-value`
- [ ] Implement input form:
  - [ ] Principal amount input
  - [ ] Interest rate input
  - [ ] Time period input (years)
  - [ ] Compounding frequency select
- [ ] Implement results display:
  - [ ] Future value (primary result)
  - [ ] Total interest earned
  - [ ] Growth percentage
- [ ] Create growth chart visualization
- [ ] Create year-by-year breakdown table
- [ ] Implement save calculation flow:
  - [ ] Save button (shows dialog)
  - [ ] Name input
  - [ ] Save to Convex (authenticated) or localStorage (anonymous)
- [ ] Implement share functionality
- [ ] Add educational content section
- [ ] Add FAQ section
- [ ] Add related calculators section
- [ ] Add SEO metadata

### 14. Calculator UI Components

- [ ] Create `CalculatorCard` wrapper component
- [ ] Create `CalculatorForm` base component
- [ ] Create `ResultDisplay` component
- [ ] Create `ResultCard` component
- [ ] Create `ChartContainer` component
- [ ] Create `DataTable` component (for schedules)
- [ ] Create `SaveDialog` component
- [ ] Create `ShareButton` component
- [ ] Create `EducationalContent` component
- [ ] Create `FAQSection` component
- [ ] Create `RelatedCalculators` component

### 15. Hooks

- [ ] Create `useCalculator` hook:
  - [ ] Manages form state
  - [ ] Handles calculation
  - [ ] Handles save
  - [ ] Handles reset
- [ ] Create `useSavedCalculations` hook
- [ ] Create `useLocale` hook
- [ ] Create `useMediaQuery` hook

---

## File Checklist

### Root Configuration
- [ ] `/package.json`
- [ ] `/turbo.json`
- [ ] `/.gitignore`
- [ ] `/.prettierrc`
- [ ] `/.env.example`

### Apps/Web
- [ ] `/apps/web/package.json`
- [ ] `/apps/web/next.config.ts`
- [ ] `/apps/web/tailwind.config.ts`
- [ ] `/apps/web/tsconfig.json`
- [ ] `/apps/web/components.json`
- [ ] `/apps/web/middleware.ts`
- [ ] `/apps/web/app/layout.tsx`
- [ ] `/apps/web/app/globals.css`
- [ ] `/apps/web/app/page.tsx` (landing)
- [ ] `/apps/web/app/not-found.tsx`
- [ ] `/apps/web/app/(auth)/sign-in/[[...sign-in]]/page.tsx`
- [ ] `/apps/web/app/(auth)/sign-up/[[...sign-up]]/page.tsx`
- [ ] `/apps/web/app/(calculators)/layout.tsx`
- [ ] `/apps/web/app/(calculators)/financial/future-value/page.tsx`

### Packages
- [ ] `/packages/ui/package.json`
- [ ] `/packages/ui/components.json`
- [ ] `/packages/ui/src/components/*.tsx`
- [ ] `/packages/calculator-core/package.json`
- [ ] `/packages/calculator-core/src/financial/future-value.ts`
- [ ] `/packages/backend/package.json`
- [ ] `/packages/backend/convex/schema.ts`
- [ ] `/packages/backend/convex/auth.config.ts`
- [ ] `/packages/backend/convex/*.ts`
- [ ] `/packages/utils/package.json`
- [ ] `/packages/utils/src/formatters/*.ts`

---

## Verification Steps

1. **Run Development Server**
   ```bash
   bun dev
   ```
   - [ ] No errors in console
   - [ ] Web app accessible at localhost:3000
   - [ ] Convex connected

2. **Test Authentication**
   - [ ] Can sign up with email
   - [ ] Can sign in
   - [ ] Can sign out
   - [ ] User appears in Convex dashboard

3. **Test Theme**
   - [ ] Toggle switches between light/dark
   - [ ] Preference persists on refresh
   - [ ] System preference detected on first visit

4. **Test Region**
   - [ ] Can select different regions
   - [ ] Currency formatting changes
   - [ ] Preference persists

5. **Test Calculator**
   - [ ] Inputs accept valid values
   - [ ] Calculate button produces results
   - [ ] Chart renders correctly
   - [ ] Table shows breakdown
   - [ ] Save works (authenticated)
   - [ ] Save works (anonymous - localStorage)

6. **Test Responsive**
   - [ ] Mobile layout works (< 640px)
   - [ ] Tablet layout works (640-1024px)
   - [ ] Desktop layout works (> 1024px)

---

## Dependencies for Next Features

This foundation enables:
- All other calculators (use same patterns)
- Dashboard feature (requires auth + saved calculations)
- SEO features (requires base pages)
- Additional UI components

---

## Notes

- Use latest versions of all packages (no pinned versions)
- Follow existing patterns in Shadcn UI documentation
- Ensure accessibility from the start (ARIA labels, keyboard nav)
- Write clean, typed code with proper error handling
