# Feature: Compound Interest Calculator

> **Priority:** Phase 1 - MVP
> **Category:** Financial
> **URL:** `/financial/compound-interest`
> **Dependencies:** Foundation, Theme & Locale

---

## Goal

Calculate the future value of an investment with compound interest, showing how money grows over time with different compounding frequencies. Help users understand the power of compounding.

---

## Success Criteria

- Calculator produces accurate compound interest calculations
- Supports multiple compounding frequencies
- Displays growth chart over time
- Shows year-by-year breakdown table
- Formats currency based on selected region
- Save and share functionality works
- Educational content and FAQs present
- Mobile responsive

---

## Inputs

| Field | Type | Validation | Default |
|-------|------|------------|---------|
| Principal Amount | Currency | > 0 | 10,000 |
| Annual Interest Rate | Percentage | 0.1 - 100 | 8% |
| Time Period | Number (years) | 1 - 50 | 10 |
| Compounding Frequency | Select | Required | Annually |

### Compounding Frequency Options
- Annually (1x/year)
- Semi-annually (2x/year)
- Quarterly (4x/year)
- Monthly (12x/year)
- Daily (365x/year)

---

## Outputs

| Output | Description | Format |
|--------|-------------|--------|
| Future Value | Final amount after compounding | Currency |
| Total Interest Earned | Future Value - Principal | Currency |
| Principal | Original investment (reference) | Currency |
| Effective Annual Rate | Actual yearly return with compounding | Percentage |
| Total Return | Percentage gain | Percentage |

---

## Formula

```
A = P × (1 + r/n)^(n×t)

Where:
- A = Future Value (amount after interest)
- P = Principal (initial investment)
- r = Annual interest rate (as decimal, e.g., 8% = 0.08)
- n = Number of times compounded per year
- t = Time in years

Effective Annual Rate (EAR):
EAR = (1 + r/n)^n - 1
```

---

## Visualizations

### 1. Growth Line Chart
- X-axis: Years (0 to time period)
- Y-axis: Amount
- Two lines:
  - Principal (flat line)
  - Total Value (curved growth line)
- Show interest earned as shaded area

### 2. Breakdown Pie Chart
- Principal portion
- Interest earned portion
- Show percentages

### 3. Year-by-Year Table
| Year | Opening Balance | Interest Earned | Closing Balance |
|------|-----------------|-----------------|-----------------|
| 1 | 10,000 | 800 | 10,800 |
| 2 | 10,800 | 864 | 11,664 |
| ... | ... | ... | ... |

---

## Implementation Checklist

### Calculation Logic
- [ ] Create `/packages/calculator-core/src/financial/compound-interest.ts`
- [ ] Implement `calculateCompoundInterest()` function
- [ ] Implement `calculateEffectiveRate()` function
- [ ] Implement `generateYearlyBreakdown()` function
- [ ] Add input validation
- [ ] Write unit tests

### UI Components
- [ ] Create calculator page at `/apps/web/app/(calculators)/financial/compound-interest/page.tsx`
- [ ] Create input form component
- [ ] Create results display component
- [ ] Add currency input with formatting
- [ ] Add percentage input with slider
- [ ] Add year slider
- [ ] Add compounding frequency dropdown

### Visualizations
- [ ] Implement growth line chart
- [ ] Implement breakdown pie chart
- [ ] Create year-by-year table component
- [ ] Add chart tooltips
- [ ] Ensure charts are responsive

### Features
- [ ] Implement calculate on input change (debounced)
- [ ] Add reset/clear button
- [ ] Implement save calculation dialog
- [ ] Implement share functionality
- [ ] Add print-friendly view

### SEO & Content
- [ ] Add page metadata (title, description)
- [ ] Add JSON-LD WebApplication schema
- [ ] Add JSON-LD FAQPage schema
- [ ] Create educational content section
- [ ] Create FAQ section (5-8 questions)
- [ ] Add related calculators links
- [ ] Add breadcrumbs

---

## Educational Content Outline

### What is Compound Interest?
- Definition of compound interest
- Difference from simple interest
- "Interest on interest" concept

### How Compound Interest Works
- Step-by-step explanation
- Example with numbers

### The Power of Compounding
- Long-term growth benefits
- Starting early advantage
- Rule of 72

### Compounding Frequency Impact
- How frequency affects returns
- Comparison table

---

## FAQ Questions

1. What is compound interest?
2. How is compound interest different from simple interest?
3. How does compounding frequency affect my returns?
4. What is the Rule of 72?
5. When should I use compound interest calculations?
6. How can I maximize compound interest?
7. What is the effective annual rate (EAR)?

---

## File Checklist

### Core Files
- [ ] `/packages/calculator-core/src/financial/compound-interest.ts`
- [ ] `/packages/calculator-core/src/financial/compound-interest.test.ts`

### Page Files
- [ ] `/apps/web/app/(calculators)/financial/compound-interest/page.tsx`

### Content Files
- [ ] `/apps/web/content/calculators/compound-interest.mdx`

---

## Verification Steps

### Calculation Accuracy
- [ ] P=10,000, r=8%, t=10, n=1 → FV = 21,589.25
- [ ] P=10,000, r=8%, t=10, n=12 → FV = 22,196.40
- [ ] P=10,000, r=8%, t=10, n=365 → FV = 22,253.46

### UI Testing
- [ ] All inputs accept valid values
- [ ] Invalid inputs show error messages
- [ ] Currency formatting follows region
- [ ] Charts render correctly
- [ ] Table shows correct data
- [ ] Mobile layout works

### Feature Testing
- [ ] Save works (authenticated)
- [ ] Save works (anonymous)
- [ ] Share generates correct data
- [ ] Reset clears form

### SEO Testing
- [ ] Meta tags present
- [ ] JSON-LD validates
- [ ] Content displays correctly
- [ ] FAQs work (accordion)
