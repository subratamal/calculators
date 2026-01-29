# Feature Documentation Index

> **Project:** Calculators App
> **Total Features:** 18 Feature Documents
> **Total Calculators:** 13 (MVP Phase 1)

---

## Implementation Order Checklist

Features should be implemented in this order. Each feature builds upon previous ones. Check off items as they're completed.

---

## Phase 0: Foundation (Must Complete First)

| # | Feature | Document | Status |
|---|---------|----------|--------|
| 00 | Foundation Setup | [00-foundation.md](./00-foundation.md) | ⬜ |
| 01 | Authentication | [01-authentication.md](./01-authentication.md) | ⬜ |
| 02 | Theme & Locale | [02-theme-and-locale.md](./02-theme-and-locale.md) | ⬜ |

**Phase 0 Deliverables:**
- [ ] Turborepo monorepo initialized
- [ ] Next.js app with Shadcn UI running
- [ ] Clerk authentication working
- [ ] Convex backend connected
- [ ] Dark/light mode functional
- [ ] Multi-region locale working
- [ ] Foundation calculator (Future Value) complete

---

## Phase 1: Financial Calculators

| # | Calculator | Document | Category | Status |
|---|------------|----------|----------|--------|
| 03 | Compound Interest | [03-calc-compound-interest.md](./03-calc-compound-interest.md) | Financial | ⬜ |
| 04 | Loan EMI | [04-calc-loan-emi.md](./04-calc-loan-emi.md) | Financial | ⬜ |
| 05 | Mortgage | [05-calc-mortgage.md](./05-calc-mortgage.md) | Financial | ⬜ |
| 06 | Savings Goal | [06-calc-savings-goal.md](./06-calc-savings-goal.md) | Financial | ⬜ |
| 07 | Net Present Value | [07-calc-npv.md](./07-calc-npv.md) | Financial | ⬜ |
| 08 | Purchasing Power | [08-calc-purchasing-power.md](./08-calc-purchasing-power.md) | Financial | ⬜ |

---

## Phase 1: Investment Calculators

| # | Calculator | Document | Category | Status |
|---|------------|----------|----------|--------|
| 09 | SIP Calculator | [09-calc-sip.md](./09-calc-sip.md) | Investment | ⬜ |
| 10 | Lump Sum | [10-calc-lump-sum.md](./10-calc-lump-sum.md) | Investment | ⬜ |
| 11 | CAGR | [11-calc-cagr.md](./11-calc-cagr.md) | Investment | ⬜ |
| 12 | DCF | [12-calc-dcf.md](./12-calc-dcf.md) | Investment | ⬜ |
| 14 | Retirement | [14-calc-retirement.md](./14-calc-retirement.md) | Investment | ⬜ |

---

## Phase 1: Tax Calculators

| # | Calculator | Document | Category | Status |
|---|------------|----------|----------|--------|
| 13 | Income Tax | [13-calc-income-tax.md](./13-calc-income-tax.md) | Tax | ⬜ |

---

## Phase 1: Utility Calculators

| # | Calculator | Document | Category | Status |
|---|------------|----------|----------|--------|
| 15 | Percentage | [15-calc-percentage.md](./15-calc-percentage.md) | Utility | ⬜ |

---

## Phase 1.5: User Features

| # | Feature | Document | Status |
|---|---------|----------|--------|
| 16 | User Dashboard | [07-user-dashboard.md](./07-user-dashboard.md) | ⬜ |

---

## Continuous: SEO & Content

| # | Feature | Document | Status |
|---|---------|----------|--------|
| 17 | SEO & Content | [08-seo-and-content.md](./08-seo-and-content.md) | ⬜ |

---

## Calculator Summary by Category

### Financial (6 Calculators)
| Calculator | URL | Key Function |
|------------|-----|--------------|
| Compound Interest | `/financial/compound-interest` | Future value with compounding |
| Loan EMI | `/financial/loan-emi` | Monthly loan payments |
| Mortgage | `/financial/mortgage` | Home loan with taxes/insurance |
| Savings Goal | `/financial/savings-goal` | Required savings for goal |
| NPV | `/financial/npv` | Investment valuation |
| Purchasing Power | `/financial/purchasing-power` | Inflation impact |

### Investment (5 Calculators)
| Calculator | URL | Key Function |
|------------|-----|--------------|
| SIP | `/investment/sip` | Systematic investment growth |
| Lump Sum | `/investment/lump-sum` | One-time investment growth |
| CAGR | `/investment/cagr` | Annualized return rate |
| DCF | `/investment/dcf` | Discounted cash flow |
| Retirement | `/investment/retirement` | Retirement planning |

### Tax (1 Calculator)
| Calculator | URL | Key Function |
|------------|-----|--------------|
| Income Tax | `/tax/income-tax` | Multi-region tax calculation |

### Utility (1 Calculator)
| Calculator | URL | Key Function |
|------------|-----|--------------|
| Percentage | `/utility/percentage` | Various percentage operations |

---

## File Structure

```
docs/features/
├── README.md                        # This index file
│
├── # Foundation (Phase 0)
├── 00-foundation.md                 # Core infrastructure
├── 01-authentication.md             # Clerk + sessions
├── 02-theme-and-locale.md           # Dark mode + regions
│
├── # Financial Calculators
├── 03-calc-compound-interest.md     # Compound interest
├── 04-calc-loan-emi.md              # Loan EMI
├── 05-calc-mortgage.md              # Mortgage
├── 06-calc-savings-goal.md          # Savings goal
├── 07-calc-npv.md                   # Net Present Value
├── 08-calc-purchasing-power.md      # Purchasing power
│
├── # Investment Calculators
├── 09-calc-sip.md                   # SIP
├── 10-calc-lump-sum.md              # Lump sum
├── 11-calc-cagr.md                  # CAGR
├── 12-calc-dcf.md                   # DCF
├── 14-calc-retirement.md            # Retirement
│
├── # Tax Calculators
├── 13-calc-income-tax.md            # Income tax
│
├── # Utility Calculators
├── 15-calc-percentage.md            # Percentage
│
├── # User Features
├── 07-user-dashboard.md             # Dashboard + settings
│
└── # SEO
    └── 08-seo-and-content.md        # SEO strategy
```

---

## Status Legend

| Icon | Status |
|------|--------|
| ⬜ | Not Started |
| 🟡 | In Progress |
| ✅ | Completed |
| 🔴 | Blocked |

---

## Each Feature Document Contains

1. **Goal** - What the feature accomplishes
2. **Success Criteria** - How to know it's done
3. **Inputs** - All input fields with types and validations
4. **Outputs** - All calculated outputs
5. **Formula** - Mathematical formulas used
6. **Visualizations** - Charts and tables required
7. **Implementation Checklist** - Step-by-step tasks
8. **Educational Content Outline** - SEO content structure
9. **FAQ Questions** - Questions to answer
10. **File Checklist** - All files to create
11. **Verification Steps** - How to test

---

## Quick Start

1. Start with **00-foundation.md**
2. Complete all Phase 0 features before calculators
3. Implement calculators in listed order
4. Each calculator is independent after foundation
5. SEO content can be done alongside calculators
6. Dashboard requires some calculators first

---

## Architecture Reference

See [ARCHITECTURE.md](../../ARCHITECTURE.md) for:
- Complete project structure
- Database schema
- Tech stack details
- Deployment configuration

---

## Notes

- Each calculator is a self-contained feature
- Can parallelize calculator development after foundation
- SEO content should be written with each calculator
- Test thoroughly before marking complete
- Update this file as progress is made
