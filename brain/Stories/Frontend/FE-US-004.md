---
tags: [frontend]
id: FE-US-004
title: Email Verification Banner
status: Draft
priority: P1
prd_ref: AUTH-4
epic: Authentication
story_points: TBD
sprint: TBD
---

## User Story
As a **newly registered user**, I want to **see a prompt to verify my email and be able to resend the verification email**,  
so that **my account is confirmed and I receive notifications reliably**.

## Acceptance Criteria
- [ ] A dismissible banner is shown at the top of the app for users whose email is not yet verified
- [ ] Banner includes a "Resend verification email" button
- [ ] Clicking resend dispatches a new verification email and shows a success toast
- [ ] Navigating to the verification link in the email marks the account as verified
- [ ] After verification, the banner no longer appears
- [ ] Banner does not block use of the app (soft gate, not hard)

## Technical Notes
- Component: `features/auth/components/VerifyEmailBanner.tsx`
- Shown in `app/(app)/layout.tsx` conditionally based on `useSession().email_verified`
- Calls `POST /api/v1/auth/verify-email`
- Relates to **BE-US-004**

## Dependencies
- [[BE-US-004]] must be implemented
- [[FE-US-002]] (session must expose `email_verified` flag)
