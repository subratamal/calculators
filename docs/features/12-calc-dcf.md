# Feature: DCF Calculator

> **Priority:** Phase 1 - MVP
> **Category:** Investment
> **URL:** `/investment/dcf`
> **Dependencies:** Foundation, Theme & Locale

---

## Goal

Calculate the Discounted Cash Flow (DCF) to determine the intrinsic value of an investment, business, or project. Help users make informed investment decisions by understanding the present value of expected future cash flows.

---

## Success Criteria

- Accurate DCF calculations
- Supports uniform and custom cash flows
- Terminal value calculation
- Sensitivity analysis (optional)
- Clear value breakdown
- Mobile responsive

---

## Inputs

| Field | Type | Validation | Default |
|-------|------|------------|---------|
| Projection Years | Number | 1 - 20 | 5 |
| Cash Flow (Year 1) | Currency | Any | 50,000 |
| Growth Rate | Percentage | -50 to 100 | 10% |
| Discount Rate | Percentage | 1 - 50 | 12% |
| Terminal Growth Rate | Percentage | 0 - 10 | 3% |
| Cash Flow Mode | Toggle | Required | Uniform Growth |

### Cash Flow Modes
- **Uniform Growth:** Year 1 CF grows at constant rate
- **Custom:** Enter each year's cash flow manually

---

## Outputs

| Output | Description | Format |
|--------|-------------|--------|
| Present Value of Cash Flows | Sum of discounted projected CFs | Currency |
| Terminal Value | Value beyond projection period | Currency |
| PV of Terminal Value | Discounted terminal value | Currency |
| Total Intrinsic Value | PV of CFs + PV of Terminal | Currency |
| Value per Share (optional) | If shares provided | Currency |

---

## Formula

```
DCF = Σ [CFt / (1+r)^t] + TV / (1+r)^n

Where:
- CFt = Cash flow at year t
- r = Discount rate
- t = Year number
- TV = Terminal Value
- n = Number of projection years

Terminal Value (Gordon Growth):
TV = CFn × (1 + g) / (r - g)

Where:
- CFn = Cash flow in final year
- g = Terminal growth rate (must be < r)

Present Value of Terminal:
PV_TV = TV / (1 + r)^n
```

---

## Visualizations

### 1. Cash Flow Waterfall Chart
```
Year 1 CF: ████████ 50,000 (PV: 44,643)
Year 2 CF: █████████ 55,000 (PV: 43,845)
Year 3 CF: ██████████ 60,500 (PV: 43,066)
Year 4 CF: ███████████ 66,550 (PV: 42,307)
Year 5 CF: ████████████ 73,205 (PV: 41,567)
Terminal:  ████████████████████████ 845,426 (PV: 479,674)
```

### 2. Value Composition Pie Chart
- PV of Years 1-5 Cash Flows
- PV of Terminal Value
- Shows how much value comes from terminal

### 3. Year-by-Year Table
| Year | Cash Flow | Discount Factor | Present Value | Cumulative PV |
|------|-----------|-----------------|---------------|---------------|
| 1 | 50,000 | 0.893 | 44,643 | 44,643 |
| 2 | 55,000 | 0.797 | 43,845 | 88,488 |
| ... | ... | ... | ... | ... |
| TV | 845,426 | 0.567 | 479,674 | Total |

---

## Implementation Checklist

### Calculation Logic
- [ ] Create `/packages/calculator-core/src/investment/dcf.ts`
- [ ] Implement `calculateDCF()` function
- [ ] Implement `calculateTerminalValue()` function
- [ ] Implement `generateCashFlowProjections()` function
- [ ] Implement `calculatePresentValue()` function
- [ ] Handle edge case: terminal growth >= discount rate
- [ ] Add input validation
- [ ] Write unit tests

### UI Components
- [ ] Create calculator page at `/apps/web/app/(calculators)/investment/dcf/page.tsx`
- [ ] Create input form with mode toggle
- [ ] Simple mode: growth rate input
- [ ] Advanced mode: custom cash flow inputs
- [ ] Dynamic add/remove periods for custom mode
- [ ] Create terminal value explanation tooltip

### Visualizations
- [ ] Implement waterfall/bar chart
- [ ] Create value composition pie chart
- [ ] Implement detailed table
- [ ] Add sensitivity matrix (optional)

### Features
- [ ] Mode toggle (simple/advanced)
- [ ] Sensitivity analysis:
  - [ ] Vary discount rate
  - [ ] Vary growth rate
  - [ ] Show value range
- [ ] Implement save and share

### SEO & Content
- [ ] Add page metadata
- [ ] Add JSON-LD schemas
- [ ] Create educational content
- [ ] Create FAQ section
- [ ] Add related calculators

---

## Educational Content Outline

### What is DCF Analysis?
- Definition and purpose
- Time value of money concept
- Intrinsic value explained

### How DCF Works
- Projecting cash flows
- Choosing discount rate
- Terminal value importance

### Key Inputs Explained
- Growth rate assumptions
- Discount rate (WACC)
- Terminal growth limitations

### Using DCF in Practice
- Stock valuation
- Business valuation
- Project evaluation
- Limitations and caveats

---

## FAQ Questions

1. What is DCF analysis?
2. What discount rate should I use?
3. What is terminal value?
4. Why is terminal value so large?
5. How do I estimate future cash flows?
6. What are the limitations of DCF?
7. DCF vs other valuation methods?
8. What is a good terminal growth rate?

---

## File Checklist

- [ ] `/packages/calculator-core/src/investment/dcf.ts`
- [ ] `/packages/calculator-core/src/investment/dcf.test.ts`
- [ ] `/apps/web/app/(calculators)/investment/dcf/page.tsx`
- [ ] `/apps/web/content/calculators/dcf.mdx`

---

## Verification Steps

### Calculation Accuracy
- [ ] CF1: 50,000, Growth: 10%, Discount: 12%, Terminal: 3%, Years: 5
  - Year 5 CF: 73,205
  - Terminal Value: 73,205 × 1.03 / (0.12 - 0.03) = 838,161
  - PV of Terminal: 838,161 / 1.12^5 = 475,530
  - Total: PV of CFs + PV of Terminal

### Edge Cases
- [ ] Terminal growth = discount rate - 1% (valid)
- [ ] Terminal growth > discount rate (error/warning)
- [ ] Zero or negative cash flows
- [ ] Custom cash flows with varying amounts

### Custom Mode
- [ ] Adding periods works
- [ ] Removing periods works
- [ ] Each period calculates correctly
