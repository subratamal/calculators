# Feature: Utility Calculator (Percentage)

> **Priority:** Phase 1 (MVP)
> **Dependencies:** Foundation Setup
> **Estimated Scope:** 1 percentage calculator with multiple modes

---

## Goal

Implement a versatile percentage calculator that handles common percentage operations users frequently need: finding percentages, calculating percentage change, and determining what percentage one number is of another.

---

## Calculator: Percentage Calculator

### URL Path
`/utility/percentage`

---

## Calculator Modes

### Mode 1: What is X% of Y?
**Use case:** "What is 15% of 200?"

| Input | Type | Default |
|-------|------|---------|
| Percentage | Number | 15 |
| Of Value | Number | 200 |

| Output | Value |
|--------|-------|
| Result | 30 |
| Formula | 15% × 200 = 30 |

### Mode 2: X is what % of Y?
**Use case:** "45 is what percent of 180?"

| Input | Type | Default |
|-------|------|---------|
| Value | Number | 45 |
| Of Total | Number | 180 |

| Output | Value |
|--------|-------|
| Percentage | 25% |
| Formula | (45 ÷ 180) × 100 = 25% |

### Mode 3: Percentage Change
**Use case:** "Percentage change from 80 to 100?"

| Input | Type | Default |
|-------|------|---------|
| Original Value | Number | 80 |
| New Value | Number | 100 |

| Output | Value |
|--------|-------|
| Change | +25% |
| Difference | +20 |
| Type | Increase |

### Mode 4: Percentage Increase/Decrease
**Use case:** "Increase 200 by 15%?"

| Input | Type | Default |
|-------|------|---------|
| Original Value | Number | 200 |
| Percentage | Number | 15 |
| Operation | Toggle | Increase |

| Output | Value |
|--------|-------|
| New Value | 230 |
| Change Amount | +30 |

### Mode 5: Reverse Percentage
**Use case:** "200 is 80% of what number?"

| Input | Type | Default |
|-------|------|---------|
| Value | Number | 200 |
| Is Percent | Number | 80 |

| Output | Value |
|--------|-------|
| Original | 250 |
| Formula | 200 ÷ 0.80 = 250 |

---

## UI Design

### Mode Selector
```
┌─────────────────────────────────────────────────────────────┐
│  Percentage Calculator                                      │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  What would you like to calculate?                          │
│                                                             │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐        │
│  │ X% of Y      │ │ X is ?% of Y │ │ % Change     │        │
│  └──────────────┘ └──────────────┘ └──────────────┘        │
│  ┌──────────────┐ ┌──────────────┐                         │
│  │ Increase by %│ │ Reverse %    │                         │
│  └──────────────┘ └──────────────┘                         │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  [Selected mode's input form]                               │
├─────────────────────────────────────────────────────────────┤
│  Result: [Calculated value]                                 │
│  Formula: [Shown formula]                                   │
└─────────────────────────────────────────────────────────────┘
```

---

## Feature Checklist

### Calculation Logic
- [ ] Create percentage calculation functions:
  - [ ] `percentageOf(percent, value)`
  - [ ] `whatPercent(value, total)`
  - [ ] `percentageChange(original, newValue)`
  - [ ] `increaseByPercent(value, percent)`
  - [ ] `decreaseByPercent(value, percent)`
  - [ ] `reversePercentage(value, percent)`

### UI Implementation
- [ ] Create page at `/utility/percentage`
- [ ] Create mode selector (tabs or cards)
- [ ] Dynamic form based on selected mode
- [ ] Instant calculation on input change
- [ ] Show formula used
- [ ] Clear/reset button

### Results Display
- [ ] Primary result prominently displayed
- [ ] Formula explanation
- [ ] Visual representation (optional bar)

### Educational Content
- [ ] Explain percentage basics
- [ ] Common use cases
- [ ] Tips for mental math
- [ ] FAQ section

---

## File Checklist

### Calculation Logic
- [ ] `/packages/calculator-core/src/utility/percentage.ts`

### Pages
- [ ] `/apps/web/app/(calculators)/utility/page.tsx` (category index)
- [ ] `/apps/web/app/(calculators)/utility/percentage/page.tsx`

### Content
- [ ] `/apps/web/content/calculators/percentage.mdx`

---

## Verification Steps

### Mode 1: X% of Y
- [ ] 15% of 200 = 30
- [ ] 50% of 100 = 50
- [ ] 100% of 50 = 50

### Mode 2: X is ?% of Y
- [ ] 45 is 25% of 180
- [ ] 50 is 50% of 100
- [ ] 25 is 100% of 25

### Mode 3: % Change
- [ ] 80 to 100 = +25%
- [ ] 100 to 80 = -20%
- [ ] 50 to 50 = 0%

### Mode 4: Increase/Decrease
- [ ] 200 + 15% = 230
- [ ] 200 - 15% = 170

### Mode 5: Reverse
- [ ] 200 is 80% of 250
- [ ] 50 is 50% of 100

---

## SEO Keywords

- Percentage Calculator
- Percent Calculator
- What is X percent of Y
- Percentage Change Calculator
- Percentage Increase Calculator
- Percentage Decrease Calculator
- How to Calculate Percentage
