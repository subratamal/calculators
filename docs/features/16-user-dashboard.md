# Feature: User Dashboard

> **Priority:** Phase 1 (After calculators)
> **Dependencies:** Foundation, Authentication, Calculators
> **Estimated Scope:** Dashboard, saved calculations, settings

---

## Goal

Provide authenticated users with a personal dashboard to view their saved calculations, manage favorites, access history, and configure preferences. The dashboard should be clean, fast, and useful for tracking financial planning activities.

---

## Dashboard Pages

| Page | URL | Description |
|------|-----|-------------|
| Dashboard Home | `/dashboard` | Overview and quick stats |
| Saved Calculations | `/saved` | All saved calculations |
| Settings | `/settings` | User preferences |

---

## Dashboard Home (`/dashboard`)

### Layout
```
┌─────────────────────────────────────────────────────────────┐
│  Welcome back, [Name]!                                      │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐           │
│  │ Saved       │ │ Favorites   │ │ Categories  │           │
│  │ 23          │ │ 5           │ │ 4           │           │
│  └─────────────┘ └─────────────┘ └─────────────┘           │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  Recent Calculations                                        │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ EMI Calculation - Home Loan      | ₹45,685 EMI | 2h ago ││
│  │ SIP Projection - Retirement      | ₹2.3Cr      | 1d ago ││
│  │ Compound Interest - FD           | ₹1.5L       | 3d ago ││
│  └─────────────────────────────────────────────────────────┘│
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  Quick Actions                                              │
│  [New Calculation] [View All Saved] [Calculator List]       │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Features
- [ ] Welcome message with user name
- [ ] Quick stats cards:
  - [ ] Total saved calculations
  - [ ] Favorite calculations
  - [ ] Categories used
- [ ] Recent calculations list (last 5-10)
- [ ] Quick action buttons
- [ ] Link to all calculators

### Checklist
- [ ] Create dashboard page layout
- [ ] Fetch user stats from Convex
- [ ] Display recent calculations
- [ ] Link items to calculator with pre-filled values
- [ ] Add "New Calculation" quick links
- [ ] Mobile responsive layout

---

## Saved Calculations (`/saved`)

### Layout
```
┌─────────────────────────────────────────────────────────────┐
│  Saved Calculations                              [+ New]    │
├─────────────────────────────────────────────────────────────┤
│  Filters: [All ▼] [Category ▼] [Favorites ◻] [Search 🔍]    │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ ⭐ Home Loan EMI Calculation                             ││
│  │    Financial • Loan EMI • Jan 15, 2025                  ││
│  │    Principal: ₹50,00,000 | Rate: 8.5% | EMI: ₹45,685    ││
│  │    [View] [Edit] [Delete] [★]                           ││
│  └─────────────────────────────────────────────────────────┘│
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ Retirement Planning 2024                                 ││
│  │    Investment • Retirement • Jan 10, 2025               ││
│  │    Target: ₹5Cr | Projected: ₹4.2Cr | Status: Behind    ││
│  │    [View] [Edit] [Delete] [☆]                           ││
│  └─────────────────────────────────────────────────────────┘│
│                                                             │
│  [Load More] or pagination                                  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Features

#### Filtering & Search
- [ ] Filter by category (Financial, Investment, Tax, etc.)
- [ ] Filter by calculator type
- [ ] Filter by favorites only
- [ ] Search by calculation name
- [ ] Sort by date (newest/oldest)
- [ ] Sort by name (A-Z/Z-A)

#### Calculation Cards
- [ ] Show calculation name
- [ ] Show category and calculator type
- [ ] Show date saved
- [ ] Show key inputs/outputs summary
- [ ] Favorite indicator (star)

#### Actions
- [ ] **View:** Open calculation in calculator with values
- [ ] **Edit:** Re-open and modify (save as new or update)
- [ ] **Delete:** Soft delete with confirmation
- [ ] **Favorite:** Toggle favorite status
- [ ] **Share:** Generate shareable link
- [ ] **Export:** Download as PDF/CSV

#### Bulk Actions
- [ ] Select multiple calculations
- [ ] Bulk delete
- [ ] Bulk export

### Checklist
- [ ] Create saved calculations page
- [ ] Implement filter UI
- [ ] Implement search functionality
- [ ] Create calculation card component
- [ ] Implement view action (navigate to calculator)
- [ ] Implement delete with confirmation dialog
- [ ] Implement favorite toggle
- [ ] Implement pagination (or infinite scroll)
- [ ] Add empty state (no saved calculations)
- [ ] Mobile responsive layout

---

## Settings Page (`/settings`)

### Layout
```
┌─────────────────────────────────────────────────────────────┐
│  Settings                                                   │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Appearance                                                 │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ Theme                                                   ││
│  │ [◉ Light] [○ Dark] [○ System]                          ││
│  └─────────────────────────────────────────────────────────┘│
│                                                             │
│  Regional Settings                                          │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ Region: [United States ▼]                               ││
│  │ Currency: [USD ($) ▼]                                   ││
│  └─────────────────────────────────────────────────────────┘│
│                                                             │
│  Calculator Defaults                                        │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ Default Interest Rate: [8%]                             ││
│  │ Default Inflation Rate: [3%]                            ││
│  │ Default Investment Period: [10 years]                   ││
│  └─────────────────────────────────────────────────────────┘│
│                                                             │
│  Notifications                                              │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ Email updates: [Toggle OFF]                             ││
│  └─────────────────────────────────────────────────────────┘│
│                                                             │
│  Account                                                    │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ [Export My Data]                                        ││
│  │ [Delete Account] ⚠️                                      ││
│  └─────────────────────────────────────────────────────────┘│
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Sections

#### Appearance
- [ ] Theme selector (Light/Dark/System)
- [ ] Persist to Convex on change
- [ ] Instant preview

#### Regional Settings
- [ ] Region selector
- [ ] Currency selector (auto-set from region)
- [ ] Locale selector (optional)

#### Calculator Defaults
- [ ] Default interest rate
- [ ] Default inflation rate
- [ ] Default investment period
- [ ] Apply to all calculators

#### Notifications
- [ ] Email updates toggle (optional feature)
- [ ] Marketing emails toggle

#### Account
- [ ] Export data (GDPR compliance)
- [ ] Delete account (with confirmation)

### Checklist
- [ ] Create settings page layout
- [ ] Create theme selector component
- [ ] Create region selector component
- [ ] Create defaults form
- [ ] Implement save on change (auto-save)
- [ ] Show "Saved" indicator
- [ ] Implement export data function
- [ ] Implement delete account flow:
  - [ ] Confirmation dialog
  - [ ] Type email to confirm
  - [ ] Soft delete in Convex
  - [ ] Sign out user
  - [ ] Redirect to home

---

## Convex Functions

### Queries
```typescript
// Get dashboard stats
getDashboardStats()
// Returns: { savedCount, favoritesCount, categoriesUsed }

// Get recent calculations
getRecentCalculations({ limit: 5 })

// Get saved calculations with filters
getSavedCalculations({
  category?: string,
  calculatorType?: string,
  favoritesOnly?: boolean,
  search?: string,
  sortBy?: 'date' | 'name',
  sortOrder?: 'asc' | 'desc',
  limit?: number,
  cursor?: string,
})

// Get user preferences
getUserPreferences()
```

### Mutations
```typescript
// Update calculation
updateCalculation({ id, name?, isFavorite? })

// Delete calculation
deleteCalculation({ id })

// Update preferences
updatePreferences({ theme?, region?, defaults? })

// Export user data
exportUserData()

// Request account deletion
requestAccountDeletion()
```

---

## File Checklist

### Pages
- [ ] `/apps/web/app/(dashboard)/layout.tsx`
- [ ] `/apps/web/app/(dashboard)/dashboard/page.tsx`
- [ ] `/apps/web/app/(dashboard)/saved/page.tsx`
- [ ] `/apps/web/app/(dashboard)/settings/page.tsx`

### Components
- [ ] `/apps/web/components/dashboard/stat-card.tsx`
- [ ] `/apps/web/components/dashboard/recent-list.tsx`
- [ ] `/apps/web/components/dashboard/calculation-card.tsx`
- [ ] `/apps/web/components/dashboard/filter-bar.tsx`
- [ ] `/apps/web/components/settings/theme-selector.tsx`
- [ ] `/apps/web/components/settings/region-selector.tsx`
- [ ] `/apps/web/components/settings/defaults-form.tsx`

### Convex
- [ ] `/packages/backend/convex/dashboard.ts` (queries)
- [ ] Update `/packages/backend/convex/calculations.ts`
- [ ] Update `/packages/backend/convex/preferences.ts`

---

## Verification Steps

### Dashboard
- [ ] Stats show correct counts
- [ ] Recent calculations load
- [ ] Clicking calculation navigates to calculator
- [ ] Quick actions work

### Saved Calculations
- [ ] All saved calculations display
- [ ] Filters work correctly
- [ ] Search finds matching calculations
- [ ] Delete removes calculation (with undo?)
- [ ] Favorite toggle works
- [ ] View navigates with correct data
- [ ] Pagination/infinite scroll works

### Settings
- [ ] Theme changes apply instantly
- [ ] Region changes apply to calculators
- [ ] Defaults save correctly
- [ ] Export downloads data file
- [ ] Delete account flows correctly

---

## Empty States

### No Saved Calculations
```
┌─────────────────────────────────────────────────────────────┐
│  📊                                                         │
│  No saved calculations yet                                  │
│                                                             │
│  Start using our calculators and save your results         │
│  to access them anytime.                                   │
│                                                             │
│  [Explore Calculators]                                      │
└─────────────────────────────────────────────────────────────┘
```

### No Search Results
```
┌─────────────────────────────────────────────────────────────┐
│  🔍                                                         │
│  No calculations match your search                          │
│                                                             │
│  Try a different search term or clear filters              │
│                                                             │
│  [Clear Filters]                                            │
└─────────────────────────────────────────────────────────────┘
```

---

## Mobile Considerations

- [ ] Dashboard cards stack vertically
- [ ] Calculation cards are swipeable for actions
- [ ] Filter bar collapses to dropdown
- [ ] Settings uses full-width sections
- [ ] Touch-friendly buttons and toggles
