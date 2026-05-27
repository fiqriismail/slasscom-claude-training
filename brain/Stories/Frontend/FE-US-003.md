---
tags: [frontend]
id: FE-US-003
title: Password Reset Flow
status: Draft
priority: P0
prd_ref: AUTH-3
epic: Authentication
story_points: TBD
sprint: TBD
---

## User Story
As a **user who has forgotten their password**, I want to **request a reset link by email and set a new password**,  
so that **I can regain access to my account**.

## Acceptance Criteria
- [ ] `/reset-password` page has a form that accepts an email address
- [ ] Submitting the form always shows a success message regardless of whether the email is registered (prevents user enumeration)
- [ ] Email contains a reset link that navigates to `/reset-password/confirm`
- [ ] `/reset-password/confirm` page accepts a new password and confirmation field
- [ ] Passwords that do not match display an inline error
- [ ] On successful password reset, user is redirected to `/login` with a success toast
- [ ] Expired or invalid reset tokens display a clear error with a link to request a new one

## Technical Notes
- Two pages: `app/(auth)/reset-password/page.tsx` and `app/(auth)/reset-password/confirm/page.tsx`
- Token passed as URL query param `?token=`
- Component: `features/auth/components/ResetPasswordForm.tsx`
- Relates to **BE-US-003**

## Dependencies
- [[BE-US-003]] must be implemented for end-to-end testing
