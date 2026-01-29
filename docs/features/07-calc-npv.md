# Feature: Net Present Value (NPV) Calculator

> **Priority:** Phase 1 - MVP
> **Category:** Financial
> **URL:** `/financial/npv`
> **Dependencies:** Foundation, Theme & Locale

---

## Goal

Calculate the Net Present Value of future cash flows to evaluate investment opportunities. Help users determine if an investment is worth pursuing by comparing the present value of returns against the initial investment.

---

## Success Criteria

- Accurate NPV calculations
- Supports both equal and custom cash flows
- Clear investment decision indicator
- Shows discounted cash flow breakdown
- Optional IRR calculation
- Mobile responsive

---

## Inputs

| Field | Type | Validation | Default |
|-------|------|------------|---------|
| Initial Investment | Currency | >= 0 | 100,000 |
| Discount Rate | Percentage | 0.1 - 50 | 10% |
| Number of Periods | Number | 1 - 30 | 5 |
| Cash Flow Mode | Toggle | Required | Equal |
| Annual Cash Flow | Currency | - | 30,000 |
| Custom Cash Flows | Array | - | - |

### Cash Flow Mode Options
- **Equal:** Same cash flow each period
- **Custom:** Enter different values for each period

---

## Outputs

| Output | Description | Format |
|--------|-------------|--------|
| Net Present Value | PV of cash flows - initial investment | Currency |
| Present Value | Sum of discounted cash flows | Currency |
| Total Cash Flows | Sum of undiscounted cash flows | Currency |
| NPV Decision | Positive = Accept, Negative = Reject | Indicator |
| Profitability Index | PV / Initial Investment | Ratio |
| IRR (optional) | Internal Rate of Return | Percentage |

---

## Formula

```
NPV = Σ [CFt / (1 + r)^t] - C0

Where:
- NPV = Net Present Value
- CFt = Cash flow at time t
- r = Discount rate (as decimal)
- t = Time period (1, 2, 3, ...)
- C0 = Initial investment (at t=0)

Present Value of single cash flow:
PV = CF / (1 + r)^t

Profitability Index:
PI = PV of Cash Flows / Initial Investment

IRR: Rate where NPV = 0 (solve iteratively)
```

---

## Visualizations

### 1. Cash Flow Bar Chart
- X-axis: Periods (0 to n)
- Y-axis: Amount
- Two bar series:
  - Nominal cash flow (original value)
  - Present value (discounted)
- Initial investment shown as negative at period 0

### 2. NPV Decision Gauge
```
    REJECT              ACCEPT
[-------|------0------|-------]
   -50K         NPV        +50K
                ↑
              +13.7K
```

### 3. Period-by-Period Table
| Period | Cash Flow | Discount Factor | Present Value | Cumulative PV |
|--------|-----------|-----------------|---------------|---------------|
| 0 | -100,000 | 1.000 | -100,000 | -100,000 |
| 1 | 30,000 | 0.909 | 27,270 | -72,730 |
| 2 | 30,000 | 0.826 | 24,790 | -47,940 |
| ... | ... | ... | ... | ... |

---

## Implementation Checklist

### Calculation Logic
- [ ] Create `/packages/calculator-core/src/financial/npv.ts`
- [ ] Implement `calculateNPV()` function
- [ ] Implement `calculatePresentValue()` function
- [ ] Implement `calculateIRR()` (Newton-Raphson method)
- [ ] Implement `generateCashFlowSchedule()` function
- [ ] Support equal and custom cash flows
- [ ] Add input validation
- [ ] Write unit tests

### UI Components
- [ ] Create calculator page at `/apps/web/app/(calculators)/financial/npv/page.tsx`
- [ ] Create input form with mode toggle
- [ ] Dynamic cash flow inputs for custom mode
- [ ] Add/remove period buttons for custom mode
- [ ] Create results display component
- [ ] NPV decision indicator (green/red)

### Visualizations
- [ ] Implement cash flow bar chart
- [ ] Create NPV decision gauge
- [ ] Implement detailed table
- [ ] Show break-even period

### Features
- [ ] Toggle between equal/custom cash flows
- [ ] "Add Period" for custom cash flows
- [ ] Sensitivity analysis (optional):
  - [ ] NPV at different discount rates
  - [ ] NPV at different growth rates
- [ ] Implement save and share

### SEO & Content
- [ ] Add page metadata
- [ ] Add JSON-LD schemas
- [ ] Create educational content
- [ ] Create FAQ section
- [ ] Add related calculators

---

## Educational Content Outline

### What is NPV?
- Definition and concept
- Time value of money
- Why NPV matters in investing

### How to Use NPV
- The NPV decision rule
- NPV > 0: Accept
- NPV < 0: Reject
- NPV = 0: Indifferent

### Understanding Discount Rate
- What discount rate to use
- Risk and return relationship
- WACC for business decisions

### NPV vs Other Methods
- NPV vs IRR
- NPV vs Payback Period
- When to use each

---

## FAQ Questions

1. What is Net Present Value (NPV)?
2. What discount rate should I use?
3. What does a positive NPV mean?
4. How is NPV different from IRR?
5. When should I use NPV analysis?
6. What are the limitations of NPV?
7. How do I estimate future cash flows?
8. What is the Profitability Index?

---

## File Checklist

- [ ] `/packages/calculator-core/src/financial/npv.ts`
- [ ] `/packages/calculator-core/src/financial/npv.test.ts`
- [ ] `/apps/web/app/(calculators)/financial/npv/page.tsx`
- [ ] `/apps/web/content/calculators/npv.mdx`

---

## Verification Steps

### Calculation Accuracy
- [ ] Initial: 100,000, CF: 30,000/yr, Rate: 10%, Periods: 5
  - PV of CFs: 113,723.60
  - NPV: +13,723.60 (Accept)

- [ ] Initial: 100,000, CF: 20,000/yr, Rate: 10%, Periods: 5
  - PV of CFs: 75,815.74
  - NPV: -24,184.26 (Reject)

### Custom Cash Flows
- [ ] Varying cash flows calculate correctly
- [ ] Adding/removing periods works
- [ ] Zero cash flow periods handled

### UI Testing
- [ ] Mode toggle switches form correctly
- [ ] Decision indicator shows correct color
- [ ] Table pagination for many periods
