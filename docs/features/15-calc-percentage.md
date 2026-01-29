# Feature: Percentage Calculator

> **Priority:** Phase 1 - MVP
> **Category:** Utility
> **URL:** `/utility/percentage`
> **Dependencies:** Foundation

---

## Goal

Provide a versatile percentage calculator that handles common percentage operations: finding percentages, calculating percentage change, determining what percentage one number is of another, and applying percentage increases/decreases. Serve as a quick utility for everyday calculations.

---

## Success Criteria

- Multiple calculation modes
- Instant results on input
- Shows formula used
- Simple, clean interface
- Works with any numbers
- Mobile responsive

---

## Calculator Modes

### Mode 1: What is X% of Y?
**Use case:** "What is 15% of 200?"

| Input | Type | Default |
|-------|------|---------|
| Percentage (X) | Number | 15 |
| Value (Y) | Number | 200 |

| Output | Description |
|--------|-------------|
| Result | 30 |
| Formula | 15% × 200 = 15/100 × 200 = 30 |

---

### Mode 2: X is what % of Y?
**Use case:** "45 is what percent of 180?"

| Input | Type | Default |
|-------|------|---------|
| Part (X) | Number | 45 |
| Whole (Y) | Number | 180 |

| Output | Description |
|--------|-------------|
| Percentage | 25% |
| Formula | (45 ÷ 180) × 100 = 25% |

---

### Mode 3: Percentage Change
**Use case:** "What's the percentage change from 80 to 100?"

| Input | Type | Default |
|-------|------|---------|
| Original Value | Number | 80 |
| New Value | Number | 100 |

| Output | Description |
|--------|-------------|
| Percentage Change | +25% |
| Absolute Change | +20 |
| Direction | Increase |
| Formula | ((100-80)/80) × 100 = 25% increase |

---

### Mode 4: Increase/Decrease by Percentage
**Use case:** "Increase 200 by 15%"

| Input | Type | Default |
|-------|------|---------|
| Original Value | Number | 200 |
| Percentage | Number | 15 |
| Operation | Toggle | Increase |

| Output | Description |
|--------|-------------|
| New Value | 230 (increase) or 170 (decrease) |
| Change Amount | +30 or -30 |
| Formula | 200 + (200 × 15/100) = 230 |

---

### Mode 5: Reverse Percentage (Find Original)
**Use case:** "200 is 80% of what number?"

| Input | Type | Default |
|-------|------|---------|
| Result Value | Number | 200 |
| Percentage | Number | 80 |

| Output | Description |
|--------|-------------|
| Original Value | 250 |
| Formula | 200 ÷ (80/100) = 200 ÷ 0.8 = 250 |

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
│  [●] X% of Y           [ ] X is ?% of Y                    │
│  [ ] % Change          [ ] Increase/Decrease               │
│  [ ] Find Original                                          │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  [Mode-specific input form]                                 │
│                                                             │
│  ┌───────────────────────────────────────────┐             │
│  │                                           │             │
│  │    15  % of  200  =  30                  │             │
│  │                                           │             │
│  └───────────────────────────────────────────┘             │
│                                                             │
│  Formula: 15 ÷ 100 × 200 = 30                              │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Inline Calculator Style
For simple display, show as natural language:
```
[ 15 ] % of [ 200 ] = 30
```

---

## Implementation Checklist

### Calculation Logic
- [ ] Create `/packages/calculator-core/src/utility/percentage.ts`
- [ ] Implement `percentageOf(percent, value)` function
- [ ] Implement `whatPercent(part, whole)` function
- [ ] Implement `percentageChange(original, newValue)` function
- [ ] Implement `increaseByPercent(value, percent)` function
- [ ] Implement `decreaseByPercent(value, percent)` function
- [ ] Implement `findOriginal(result, percent)` function
- [ ] Add input validation
- [ ] Write unit tests

### UI Components
- [ ] Create calculator page at `/apps/web/app/(calculators)/utility/percentage/page.tsx`
- [ ] Create mode selector (radio buttons or tabs)
- [ ] Create dynamic form based on mode
- [ ] Inline formula display
- [ ] Instant calculation on input change
- [ ] Clear/reset button

### Features
- [ ] No "Calculate" button - instant results
- [ ] Show formula for educational value
- [ ] Copy result button
- [ ] Implement save and share (optional for utility)

### SEO & Content
- [ ] Add page metadata
- [ ] Add JSON-LD schemas
- [ ] Create educational content
- [ ] Create FAQ section

---

## Educational Content Outline

### What is Percentage?
- Definition (per hundred)
- How percentages work
- Converting decimals and fractions

### Common Percentage Calculations
- Tips and discounts
- Tax calculations
- Growth rates
- Scores and grades

### Mental Math Tips
- Finding 10% quickly
- Finding 25% (divide by 4)
- Combining percentages

### Common Mistakes
- Percentage of vs percentage off
- Additive vs multiplicative changes
- Original vs new value

---

## FAQ Questions

1. How do I calculate a percentage?
2. How do I find what percentage one number is of another?
3. How do I calculate percentage increase?
4. How do I calculate percentage decrease?
5. How do I find the original number before a percentage was applied?
6. What's the difference between percentage points and percent change?
7. How do I calculate a 15% tip?

---

## File Checklist

- [ ] `/packages/calculator-core/src/utility/percentage.ts`
- [ ] `/packages/calculator-core/src/utility/percentage.test.ts`
- [ ] `/apps/web/app/(calculators)/utility/percentage/page.tsx`
- [ ] `/apps/web/content/calculators/percentage.mdx`

---

## Verification Steps

### Mode 1: X% of Y
- [ ] 15% of 200 = 30
- [ ] 50% of 100 = 50
- [ ] 100% of 50 = 50
- [ ] 0% of 100 = 0
- [ ] 150% of 100 = 150

### Mode 2: X is ?% of Y
- [ ] 45 is 25% of 180
- [ ] 50 is 50% of 100
- [ ] 25 is 100% of 25
- [ ] 0 is 0% of 100

### Mode 3: Percentage Change
- [ ] 80 to 100 = +25%
- [ ] 100 to 80 = -20%
- [ ] 50 to 50 = 0%
- [ ] 100 to 200 = +100%

### Mode 4: Increase/Decrease
- [ ] 200 + 15% = 230
- [ ] 200 - 15% = 170
- [ ] 100 + 100% = 200
- [ ] 100 - 50% = 50

### Mode 5: Reverse
- [ ] 200 is 80% of 250
- [ ] 50 is 50% of 100
- [ ] 30 is 15% of 200

### Edge Cases
- [ ] Zero values (where valid)
- [ ] Negative numbers (change direction)
- [ ] Very large numbers
- [ ] Decimal percentages
