# Feature: Mortgage Calculator

> **Priority:** Phase 1 - MVP
> **Category:** Financial
> **URL:** `/financial/mortgage`
> **Dependencies:** Foundation, Theme & Locale

---

## Goal

Calculate monthly mortgage payments including principal, interest, property taxes, insurance, and PMI. Show users the complete picture of home ownership costs and how equity builds over time.

---

## Success Criteria

- Accurate mortgage payment calculations
- Includes taxes, insurance, and PMI
- Shows equity buildup over time
- Displays monthly payment breakdown
- Handles different loan terms
- Region-specific defaults
- Mobile responsive

---

## Inputs

| Field | Type | Validation | Default |
|-------|------|------------|---------|
| Home Price | Currency | > 0 | 400,000 |
| Down Payment | Currency or % | >= 0 | 20% |
| Down Payment Type | Toggle | - | Percentage |
| Loan Term | Select | Required | 30 years |
| Interest Rate | Percentage | 0.1 - 20 | 7% |
| Property Tax (annual) | Currency | >= 0 | Auto |
| Home Insurance (annual) | Currency | >= 0 | Auto |
| HOA Fees (monthly) | Currency | >= 0 | 0 |
| PMI Rate | Percentage | 0 - 2 | 0.5% |

### Loan Term Options
- 10 years
- 15 years
- 20 years
- 30 years

### Auto-Calculated Defaults
- Property Tax: ~1.1% of home value (US), varies by region
- Home Insurance: ~0.35% of home value

---

## Outputs

| Output | Description | Format |
|--------|-------------|--------|
| Monthly Payment | Total monthly (all components) | Currency |
| Principal & Interest | Base loan payment | Currency |
| Property Tax (monthly) | Annual tax / 12 | Currency |
| Insurance (monthly) | Annual insurance / 12 | Currency |
| PMI (monthly) | If down payment < 20% | Currency |
| HOA Fees | Monthly HOA | Currency |
| Loan Amount | Home price - down payment | Currency |
| Total Interest | Interest over loan life | Currency |
| Total Cost | All payments over loan life | Currency |
| PMI Removal Date | When equity reaches 20% | Date |

---

## Formula

```
Principal & Interest (P&I):
M = P × [r(1+r)^n] / [(1+r)^n - 1]

Where:
- M = Monthly principal & interest payment
- P = Loan amount (home price - down payment)
- r = Monthly interest rate (annual / 12)
- n = Total number of payments (years × 12)

Total Monthly Payment:
Total = P&I + Property Tax/12 + Insurance/12 + PMI + HOA

PMI (if down payment < 20%):
PMI = Loan Amount × PMI Rate / 12

PMI drops when equity reaches 20%:
Equity = Home Value × 20%
Find month when principal paid >= Equity threshold
```

---

## Visualizations

### 1. Monthly Payment Breakdown Pie Chart
- Principal & Interest
- Property Tax
- Insurance
- PMI (if applicable)
- HOA (if applicable)

### 2. Equity Buildup Line Chart
- X-axis: Years
- Y-axis: Amount
- Lines:
  - Home Value (can assume appreciation)
  - Remaining Loan Balance
  - Equity (difference)
- Mark PMI removal point

### 3. Amortization Summary Table
| Year | Principal Paid | Interest Paid | Remaining Balance | Equity |
|------|----------------|---------------|-------------------|--------|
| 1 | 5,400 | 22,100 | 314,600 | 85,400 |
| 2 | 5,800 | 21,700 | 308,800 | 91,200 |
| ... | ... | ... | ... | ... |

---

## Implementation Checklist

### Calculation Logic
- [ ] Create `/packages/calculator-core/src/financial/mortgage.ts`
- [ ] Implement `calculateMortgagePayment()` function
- [ ] Implement `calculatePMI()` function
- [ ] Implement `findPMIRemovalMonth()` function
- [ ] Implement `generateEquitySchedule()` function
- [ ] Add regional property tax defaults
- [ ] Add input validation
- [ ] Write unit tests

### UI Components
- [ ] Create calculator page at `/apps/web/app/(calculators)/financial/mortgage/page.tsx`
- [ ] Create input form with collapsible advanced options
- [ ] Down payment toggle ($ vs %)
- [ ] Show loan amount dynamically
- [ ] Create results display component
- [ ] Show PMI warning if < 20% down

### Visualizations
- [ ] Implement payment breakdown pie chart
- [ ] Implement equity line chart
- [ ] Create amortization summary table
- [ ] Add affordability indicator (optional)

### Features
- [ ] Auto-calculate property tax based on region
- [ ] Auto-calculate insurance estimate
- [ ] Show when PMI drops off
- [ ] Implement save and share
- [ ] Add "What can I afford?" reverse calculator (optional)

### SEO & Content
- [ ] Add page metadata
- [ ] Add JSON-LD schemas
- [ ] Create educational content
- [ ] Create FAQ section
- [ ] Add related calculators

---

## Educational Content Outline

### What is a Mortgage?
- Definition and basics
- How mortgages work
- Types of mortgages

### Understanding Your Monthly Payment
- Principal and interest explained
- Escrow (taxes and insurance)
- PMI explanation

### How Much Home Can You Afford?
- 28/36 rule
- Debt-to-income ratio
- Other factors

### Tips for First-Time Home Buyers
- Down payment strategies
- Improving your rate
- Hidden costs of homeownership

---

## FAQ Questions

1. What is included in a mortgage payment?
2. What is PMI and when do I need it?
3. How much down payment do I need?
4. Should I choose 15-year or 30-year mortgage?
5. How can I get a lower interest rate?
6. What is escrow?
7. When does PMI go away?
8. What's the difference between fixed and adjustable rate?

---

## File Checklist

- [ ] `/packages/calculator-core/src/financial/mortgage.ts`
- [ ] `/packages/calculator-core/src/financial/mortgage.test.ts`
- [ ] `/apps/web/app/(calculators)/financial/mortgage/page.tsx`
- [ ] `/apps/web/content/calculators/mortgage.mdx`

---

## Verification Steps

### Calculation Accuracy
- [ ] Home: 400,000, Down: 80,000 (20%), Rate: 7%, Term: 30
  - Loan: 320,000
  - P&I: ~2,129/month
  - No PMI (20% down)

- [ ] Home: 400,000, Down: 40,000 (10%), Rate: 7%, Term: 30
  - Loan: 360,000
  - P&I: ~2,395/month
  - PMI: ~150/month (until 20% equity)

### Regional Testing
- [ ] US defaults work correctly
- [ ] Property tax estimates reasonable
- [ ] Currency formatting correct
