# Feature: Loan EMI Calculator

> **Priority:** Phase 1 - MVP
> **Category:** Financial
> **URL:** `/financial/loan-emi`
> **Dependencies:** Foundation, Theme & Locale

---

## Goal

Calculate the Equated Monthly Installment (EMI) for any loan type, providing a complete amortization schedule showing the principal and interest breakdown for each payment. Help users understand the true cost of borrowing.

---

## Success Criteria

- Calculator produces accurate EMI calculations
- Full amortization schedule displayed
- Principal vs interest breakdown shown
- Supports different tenure units (years/months)
- Currency formatting based on region
- Save and share functionality works
- Mobile responsive

---

## Inputs

| Field | Type | Validation | Default |
|-------|------|------------|---------|
| Loan Amount | Currency | > 0 | 500,000 |
| Annual Interest Rate | Percentage | 0.1 - 50 | 10% |
| Loan Tenure | Number | 1 - 360 | 20 |
| Tenure Unit | Select | Required | Years |

### Tenure Unit Options
- Years (convert to months internally)
- Months

---

## Outputs

| Output | Description | Format |
|--------|-------------|--------|
| Monthly EMI | Fixed monthly payment | Currency |
| Total Interest | Total interest over loan life | Currency |
| Total Payment | Principal + Total Interest | Currency |
| Interest to Principal Ratio | Interest as % of principal | Percentage |

---

## Formula

```
EMI = P × r × (1+r)^n / ((1+r)^n - 1)

Where:
- EMI = Equated Monthly Installment
- P = Principal loan amount
- r = Monthly interest rate (annual rate / 12 / 100)
- n = Total number of monthly payments (tenure in months)

For each month:
- Interest Component = Outstanding Principal × Monthly Rate
- Principal Component = EMI - Interest Component
- New Outstanding = Previous Outstanding - Principal Component
```

---

## Visualizations

### 1. Payment Breakdown Pie Chart
- Principal portion
- Interest portion
- Show percentages and amounts

### 2. Yearly Principal vs Interest Bar Chart
- X-axis: Years
- Y-axis: Amount
- Stacked bars: Principal (bottom) + Interest (top)
- Shows how interest decreases and principal increases over time

### 3. Amortization Schedule Table
| Month | EMI | Principal | Interest | Outstanding Balance |
|-------|-----|-----------|----------|---------------------|
| 1 | 4,825 | 680 | 4,145 | 499,320 |
| 2 | 4,825 | 686 | 4,139 | 498,634 |
| ... | ... | ... | ... | ... |

Options:
- [ ] View monthly
- [ ] View yearly (aggregated)
- [ ] Download CSV

---

## Implementation Checklist

### Calculation Logic
- [ ] Create `/packages/calculator-core/src/financial/loan-emi.ts`
- [ ] Implement `calculateEMI()` function
- [ ] Implement `generateAmortizationSchedule()` function
- [ ] Implement `calculateYearlySummary()` function
- [ ] Add input validation
- [ ] Handle edge cases (very low/high rates)
- [ ] Write unit tests

### UI Components
- [ ] Create calculator page at `/apps/web/app/(calculators)/financial/loan-emi/page.tsx`
- [ ] Create input form component
- [ ] Create results display component
- [ ] Add loan amount input with quick presets
- [ ] Add interest rate input with current market rates info
- [ ] Add tenure slider with year/month toggle

### Visualizations
- [ ] Implement breakdown pie chart
- [ ] Implement yearly bar chart
- [ ] Create amortization table component
- [ ] Add monthly/yearly toggle for table
- [ ] Add CSV download for table
- [ ] Ensure charts are responsive

### Features
- [ ] Implement calculate on input change
- [ ] Add reset/clear button
- [ ] Implement save calculation dialog
- [ ] Implement share functionality
- [ ] Add print-friendly view
- [ ] Add "Compare with another loan" feature (optional)

### SEO & Content
- [ ] Add page metadata
- [ ] Add JSON-LD schemas
- [ ] Create educational content
- [ ] Create FAQ section
- [ ] Add related calculators
- [ ] Add breadcrumbs

---

## Educational Content Outline

### What is EMI?
- Definition of EMI
- How EMI works
- Fixed vs floating rate EMI

### How is EMI Calculated?
- Formula explanation
- Example calculation
- Why EMI stays constant

### Understanding Your Amortization Schedule
- How to read the schedule
- Interest front-loading explained
- Benefits of tracking your loan

### Tips for Managing Your EMI
- Choosing the right tenure
- Prepayment benefits
- Part-payment strategies

---

## FAQ Questions

1. What is EMI?
2. How is EMI calculated?
3. Does EMI change during the loan tenure?
4. What factors affect my EMI amount?
5. Should I choose a longer or shorter tenure?
6. Can I prepay my loan to reduce EMI?
7. What is the difference between fixed and floating rate EMI?
8. How does tenure affect total interest paid?

---

## File Checklist

### Core Files
- [ ] `/packages/calculator-core/src/financial/loan-emi.ts`
- [ ] `/packages/calculator-core/src/financial/loan-emi.test.ts`

### Page Files
- [ ] `/apps/web/app/(calculators)/financial/loan-emi/page.tsx`

### Content Files
- [ ] `/apps/web/content/calculators/loan-emi.mdx`

---

## Verification Steps

### Calculation Accuracy
- [ ] P=500,000, r=10%, t=20 years → EMI = 4,825
- [ ] P=1,000,000, r=8.5%, t=15 years → EMI = 9,847
- [ ] P=200,000, r=12%, t=5 years → EMI = 4,449

### Amortization Verification
- [ ] Sum of all principal payments = loan amount
- [ ] Sum of all interest payments = total interest
- [ ] Final outstanding balance = 0

### UI Testing
- [ ] All inputs work correctly
- [ ] Tenure unit toggle works
- [ ] Table pagination/scroll works
- [ ] CSV download works
- [ ] Mobile layout works

### Regional Testing
- [ ] INR formatting (lakhs)
- [ ] USD formatting
- [ ] GBP/EUR formatting
