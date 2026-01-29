# Feature: Authentication System

> **Priority:** Phase 0 (Part of Foundation)
> **Dependencies:** Foundation Setup
> **Estimated Scope:** User authentication and session management

---

## Goal

Implement a complete authentication system using Clerk that supports anonymous usage, authenticated access, and seamless migration of data when users sign up. Users should be able to use all calculators without signing in, with the option to create an account to save calculations permanently.

---

## Success Criteria

- Anonymous users can use all calculators freely
- Anonymous calculations are stored temporarily (30 days)
- Sign up/sign in flow works smoothly
- User data syncs to Convex on sign up
- Anonymous calculations migrate to account on sign up
- Protected routes require authentication
- User menu shows profile and options
- Sign out works correctly

---

## Feature Checklist

### 1. Clerk Setup

- [ ] Create Clerk application at clerk.com
- [ ] Configure application settings:
  - [ ] Application name
  - [ ] Logo (optional)
  - [ ] Primary color (fuchsia)
- [ ] Enable authentication methods:
  - [ ] Email/password
  - [ ] Google OAuth (optional)
  - [ ] GitHub OAuth (optional)
- [ ] Configure session settings
- [ ] Get API keys:
  - [ ] `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
  - [ ] `CLERK_SECRET_KEY`
- [ ] Set up JWT template for Convex

### 2. Clerk Integration with Next.js

- [ ] Install `@clerk/nextjs`
- [ ] Configure environment variables
- [ ] Wrap app with `ClerkProvider` in root layout
- [ ] Create middleware (`middleware.ts`):
  ```typescript
  // Protected routes: /dashboard, /saved, /settings
  // Public routes: everything else
  ```
- [ ] Configure redirect URLs:
  - [ ] `NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in`
  - [ ] `NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up`
  - [ ] `NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/`
  - [ ] `NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/`

### 3. Authentication Pages

- [ ] Create `(auth)` route group
- [ ] Create sign-in page:
  - [ ] `/app/(auth)/sign-in/[[...sign-in]]/page.tsx`
  - [ ] Use `<SignIn />` component
  - [ ] Custom styling to match theme
  - [ ] Centered layout
- [ ] Create sign-up page:
  - [ ] `/app/(auth)/sign-up/[[...sign-up]]/page.tsx`
  - [ ] Use `<SignUp />` component
  - [ ] Custom styling to match theme
  - [ ] Centered layout
- [ ] Handle OAuth callbacks

### 4. Clerk-Convex Integration

- [ ] Install `convex` with Clerk support
- [ ] Create `auth.config.ts` in Convex:
  ```typescript
  export default {
    providers: [{
      domain: process.env.CLERK_JWT_ISSUER_DOMAIN,
      applicationID: "convex",
    }],
  };
  ```
- [ ] Create `ConvexProviderWithClerk` wrapper
- [ ] Configure JWT issuer domain
- [ ] Test authentication flow with Convex

### 5. User Sync (Webhook)

- [ ] Set up Clerk webhook in dashboard
- [ ] Create webhook endpoint:
  - [ ] `/app/api/webhooks/clerk/route.ts`
- [ ] Handle events:
  - [ ] `user.created` → Create user in Convex
  - [ ] `user.updated` → Update user in Convex
  - [ ] `user.deleted` → Soft delete in Convex
- [ ] Verify webhook signature (SVIX)
- [ ] Create/update user in Convex:
  ```typescript
  // users table: clerkId, email, name, imageUrl
  ```
- [ ] Create default preferences on user creation

### 6. User Context & Hooks

- [ ] Create `useCurrentUser` hook:
  - [ ] Get Clerk user identity
  - [ ] Get Convex user data
  - [ ] Return combined user object
- [ ] Create `useAuth` wrapper hook:
  - [ ] `isSignedIn`
  - [ ] `isLoading`
  - [ ] `signOut`
- [ ] Create `useRequireAuth` hook for protected components

### 7. Anonymous Session Management

- [ ] Create `SessionContext`:
  - [ ] Generate UUID on first visit
  - [ ] Store in localStorage
  - [ ] Provide sessionId to components
- [ ] Create session ID generator:
  ```typescript
  // Use crypto.randomUUID() or uuid library
  ```
- [ ] Persist session across browser sessions
- [ ] Clear session on explicit user action only

### 8. Anonymous Calculation Storage

- [ ] Create `anonymousCalculations` table in Convex
- [ ] Create `saveAnonymousCalculation` mutation:
  - [ ] sessionId
  - [ ] calculatorType
  - [ ] inputs
  - [ ] results
  - [ ] expiresAt (30 days)
- [ ] Create `getAnonymousCalculations` query
- [ ] Create cleanup cron job for expired data

### 9. Authentication Migration

- [ ] Detect when anonymous user signs up/in
- [ ] Query anonymous calculations by sessionId
- [ ] Create `migrateAnonymousCalculations` mutation:
  - [ ] Move to `savedCalculations` table
  - [ ] Delete from `anonymousCalculations`
  - [ ] Generate new sessionId
- [ ] Show migration banner:
  - [ ] "You have X saved calculations. Save to account?"
  - [ ] "Save" button → trigger migration
  - [ ] "Dismiss" button → skip (data expires naturally)
- [ ] Handle migration errors gracefully

### 10. Header Authentication UI

- [ ] Create sign in button (anonymous):
  - [ ] "Sign In" button
  - [ ] Links to `/sign-in`
- [ ] Create sign up button (anonymous):
  - [ ] "Sign Up" button
  - [ ] Links to `/sign-up`
- [ ] Create user menu (authenticated):
  - [ ] User avatar/initials
  - [ ] Dropdown menu:
    - [ ] Dashboard link
    - [ ] Saved Calculations link
    - [ ] Settings link
    - [ ] Divider
    - [ ] Sign Out button
- [ ] Style components to match header

### 11. Protected Route Handling

- [ ] Define protected routes in middleware:
  ```typescript
  const isProtectedRoute = createRouteMatcher([
    '/dashboard(.*)',
    '/saved(.*)',
    '/settings(.*)',
  ]);
  ```
- [ ] Redirect unauthenticated users to sign-in
- [ ] Preserve return URL for redirect after sign-in
- [ ] Show appropriate UI for protected pages loading state

### 12. Auth State in Calculators

- [ ] Show "Sign in to save permanently" for anonymous
- [ ] Show "Save" button for authenticated
- [ ] Conditional UI based on auth state:
  - [ ] Save button label
  - [ ] History link
  - [ ] Export options

---

## File Checklist

- [ ] `/apps/web/middleware.ts`
- [ ] `/apps/web/app/(auth)/sign-in/[[...sign-in]]/page.tsx`
- [ ] `/apps/web/app/(auth)/sign-up/[[...sign-up]]/page.tsx`
- [ ] `/apps/web/app/api/webhooks/clerk/route.ts`
- [ ] `/apps/web/components/providers/convex-provider.tsx`
- [ ] `/apps/web/contexts/SessionContext.tsx`
- [ ] `/apps/web/hooks/useCurrentUser.ts`
- [ ] `/apps/web/components/layout/user-menu.tsx`
- [ ] `/apps/web/components/layout/auth-buttons.tsx`
- [ ] `/apps/web/components/migration-banner.tsx`
- [ ] `/packages/backend/convex/auth.config.ts`
- [ ] `/packages/backend/convex/users.ts`
- [ ] `/packages/backend/convex/anonymousCalculations.ts`
- [ ] `/packages/backend/convex/http.ts`

---

## Verification Steps

1. **Anonymous Flow**
   - [ ] Visit site without signing in
   - [ ] Use a calculator
   - [ ] Save calculation (stored with sessionId)
   - [ ] Refresh page - calculation still accessible
   - [ ] Clear localStorage - new session starts

2. **Sign Up Flow**
   - [ ] Click "Sign Up"
   - [ ] Complete registration
   - [ ] Redirected back to app
   - [ ] User appears in Clerk dashboard
   - [ ] User appears in Convex users table
   - [ ] Default preferences created

3. **Sign In Flow**
   - [ ] Click "Sign In"
   - [ ] Enter credentials
   - [ ] Redirected back to app
   - [ ] User menu shows in header

4. **Migration Flow**
   - [ ] As anonymous, save some calculations
   - [ ] Sign up for account
   - [ ] Migration banner appears
   - [ ] Click "Save to Account"
   - [ ] Calculations appear in saved history
   - [ ] Anonymous calculations deleted

5. **Protected Routes**
   - [ ] Visit `/dashboard` while signed out
   - [ ] Redirected to sign-in
   - [ ] Sign in
   - [ ] Redirected back to dashboard

6. **Sign Out**
   - [ ] Click user menu
   - [ ] Click "Sign Out"
   - [ ] Returned to signed-out state
   - [ ] Protected routes no longer accessible

---

## Error Handling

- [ ] Network errors during auth
- [ ] Invalid credentials message
- [ ] OAuth provider errors
- [ ] Webhook failures (retry logic)
- [ ] Migration failures (keep anonymous data)

---

## Security Considerations

- [ ] HTTPS only (Clerk enforces)
- [ ] Secure cookie settings
- [ ] CSRF protection (built into Clerk)
- [ ] Rate limiting on auth endpoints
- [ ] Webhook signature verification
- [ ] No sensitive data in localStorage (only sessionId)
