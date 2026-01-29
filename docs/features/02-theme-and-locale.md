# Feature: Theme & Locale System

> **Priority:** Phase 0 (Part of Foundation)
> **Dependencies:** Foundation Setup
> **Estimated Scope:** Dark/light mode and multi-region support

---

## Goal

Implement a comprehensive theming system (dark/light/system modes) and multi-region locale support that provides localized currency formatting, number formatting, and region-specific calculator variations. Users can manually select their preferences or rely on automatic detection.

---

## Success Criteria

- Dark/light/system theme modes work correctly
- Theme persists across sessions
- Region selector allows manual country selection
- Currency and number formatting adapts to region
- Region preference persists across sessions
- Authenticated users have preferences synced to account

---

## Feature Checklist

### 1. Theme System

#### Theme Provider
- [ ] Create `ThemeProvider` component
- [ ] Support three modes:
  - [ ] `light` - Light theme
  - [ ] `dark` - Dark theme
  - [ ] `system` - Follow OS preference
- [ ] Detect system preference using `matchMedia`
- [ ] Listen for system preference changes
- [ ] Apply theme class to `<html>` element
- [ ] Prevent flash of wrong theme (script in `<head>`)

#### Theme Persistence
- [ ] Store preference in localStorage (anonymous)
- [ ] Sync preference to Convex (authenticated)
- [ ] Load saved preference on mount
- [ ] Default to `system` for new users

#### Theme Toggle
- [ ] Create `ThemeToggle` component
- [ ] Show current theme icon (sun/moon/monitor)
- [ ] Dropdown with three options
- [ ] Accessible keyboard navigation
- [ ] Animate icon transitions (optional)

#### CSS Variables
- [ ] Define color palette in CSS variables
- [ ] Light mode colors:
  ```css
  --background: 0 0% 100%;
  --foreground: 240 10% 3.9%;
  --primary: 292 91% 73%; /* Fuchsia */
  /* ... */
  ```
- [ ] Dark mode colors:
  ```css
  --background: 240 10% 3.9%;
  --foreground: 0 0% 98%;
  --primary: 292 91% 73%;
  /* ... */
  ```
- [ ] Apply via `.light` and `.dark` classes

### 2. Locale/Region System

#### Supported Regions
- [ ] United States (US)
  - [ ] Currency: USD ($)
  - [ ] Locale: en-US
  - [ ] Number format: 1,234.56
- [ ] India (IN)
  - [ ] Currency: INR (₹)
  - [ ] Locale: en-IN
  - [ ] Number format: 1,23,456.78 (lakhs system)
- [ ] United Kingdom (UK)
  - [ ] Currency: GBP (£)
  - [ ] Locale: en-GB
  - [ ] Number format: 1,234.56
- [ ] European Union (EU)
  - [ ] Currency: EUR (€)
  - [ ] Locale: varies (default en-EU)
  - [ ] Number format: 1.234,56

#### Region Constants
- [ ] Create region configuration file:
  ```typescript
  // packages/utils/src/constants/regions.ts
  export const REGIONS = {
    US: { code: 'US', name: 'United States', ... },
    IN: { code: 'IN', name: 'India', ... },
    UK: { code: 'UK', name: 'United Kingdom', ... },
    EU: { code: 'EU', name: 'European Union', ... },
  };
  ```
- [ ] Include for each region:
  - [ ] Code (ISO)
  - [ ] Display name
  - [ ] Currency code
  - [ ] Currency symbol
  - [ ] Locale string
  - [ ] Number format options
  - [ ] Tax system identifier

#### Region Provider
- [ ] Create `LocaleContext`
- [ ] Provide:
  - [ ] Current region
  - [ ] Set region function
  - [ ] Currency formatter
  - [ ] Number formatter
  - [ ] Date formatter
- [ ] Detection flow:
  1. Check authenticated user preference
  2. Check localStorage
  3. Check browser locale (`navigator.language`)
  4. Default to US

#### Region Selector
- [ ] Create dropdown component in header
- [ ] Show current region flag/code
- [ ] List all supported regions
- [ ] Show flag emoji + country name
- [ ] Persist selection on change

#### Formatting Utilities

**Currency Formatter:**
- [ ] Create `formatCurrency(amount, region)` function
- [ ] Handle locale-specific formatting
- [ ] Support decimal precision options
- [ ] Handle large numbers appropriately
- [ ] Handle negative values

**Number Formatter:**
- [ ] Create `formatNumber(value, region)` function
- [ ] Support Indian numbering system (lakhs/crores)
- [ ] Support percentage formatting
- [ ] Support compact notation (1K, 1M)

**Date Formatter:**
- [ ] Create `formatDate(date, region)` function
- [ ] Support various date formats
- [ ] Handle relative dates

### 3. Preference Persistence

#### Anonymous Users
- [ ] Store theme in `localStorage.theme`
- [ ] Store region in `localStorage.region`
- [ ] Load on page mount
- [ ] Update on change

#### Authenticated Users
- [ ] Store in Convex `userPreferences` table:
  - [ ] `theme: 'light' | 'dark' | 'system'`
  - [ ] `region: 'US' | 'IN' | 'UK' | 'EU'`
  - [ ] `defaultCurrency: string`
  - [ ] `locale: string`
- [ ] Sync to server on change
- [ ] Load from server on sign-in
- [ ] Override localStorage with server values

### 4. Calculator Integration

- [ ] Use `useLocale` hook in calculators
- [ ] Format all currency outputs
- [ ] Format all number inputs/outputs
- [ ] Show currency symbol in input fields
- [ ] Adjust calculator labels for region (optional)

---

## File Checklist

### Theme System
- [ ] `/apps/web/components/providers/theme-provider.tsx`
- [ ] `/apps/web/components/layout/theme-toggle.tsx`
- [ ] `/apps/web/hooks/useTheme.ts`
- [ ] `/packages/ui/src/styles/globals.css` (CSS variables)

### Locale System
- [ ] `/apps/web/contexts/LocaleContext.tsx`
- [ ] `/apps/web/components/layout/region-selector.tsx`
- [ ] `/apps/web/hooks/useLocale.ts`
- [ ] `/packages/utils/src/constants/regions.ts`
- [ ] `/packages/utils/src/formatters/currency.ts`
- [ ] `/packages/utils/src/formatters/number.ts`
- [ ] `/packages/utils/src/formatters/date.ts`
- [ ] `/packages/utils/src/formatters/index.ts`

### Convex Integration
- [ ] `/packages/backend/convex/preferences.ts`

---

## Verification Steps

### Theme Testing
1. **Light Mode**
   - [ ] Select light mode
   - [ ] All components use light colors
   - [ ] Refresh page - still light
   - [ ] Open in new tab - still light

2. **Dark Mode**
   - [ ] Select dark mode
   - [ ] All components use dark colors
   - [ ] Charts/graphs adapt to dark mode
   - [ ] Refresh page - still dark

3. **System Mode**
   - [ ] Select system mode
   - [ ] Matches OS preference
   - [ ] Change OS preference (if possible)
   - [ ] Theme updates automatically

4. **No Flash**
   - [ ] Hard refresh page
   - [ ] No white flash on dark mode
   - [ ] No dark flash on light mode

### Region Testing
1. **US Region**
   - [ ] Select US
   - [ ] Currency shows as $1,234.56
   - [ ] Large numbers: $1,234,567.89

2. **India Region**
   - [ ] Select India
   - [ ] Currency shows as ₹1,234.56
   - [ ] Large numbers: ₹12,34,567.89 (lakhs)

3. **UK Region**
   - [ ] Select UK
   - [ ] Currency shows as £1,234.56

4. **EU Region**
   - [ ] Select EU
   - [ ] Currency shows as €1.234,56 (decimal comma)

5. **Persistence**
   - [ ] Select a region
   - [ ] Refresh page
   - [ ] Same region selected
   - [ ] Sign in
   - [ ] Preference synced from account (if different)

### Calculator Integration
- [ ] Open any calculator
- [ ] Enter values
- [ ] Results formatted in selected currency
- [ ] Change region
- [ ] Results reformat automatically

---

## Edge Cases

- [ ] Browser doesn't support `matchMedia`
- [ ] localStorage unavailable (private browsing)
- [ ] Invalid region in localStorage
- [ ] Currency amounts with many decimals
- [ ] Very large numbers (billions/trillions)
- [ ] Negative currency amounts
- [ ] Zero values

---

## Accessibility

- [ ] Theme toggle has aria-label
- [ ] Region selector has aria-label
- [ ] Keyboard navigation works
- [ ] Focus visible on all interactive elements
- [ ] Screen reader announces changes
