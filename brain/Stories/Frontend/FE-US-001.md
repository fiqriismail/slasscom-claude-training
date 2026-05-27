---
tags: [frontend]
id: FE-US-001
title: User Sign Up with Email and Password
status: Draft
priority: P0
prd_ref: AUTH-1
epic: Authentication
story_points: TBD
sprint: TBD
---

## User Story
As a **new user**, I want to **sign up with my email and password**,  
so that **I can create an account and start using TinyPM**.

## Acceptance Criteria
- [ ] Signup form collects full name, email address, and password
- [ ] Email format is validated client-side before submission
- [ ] Password must meet a minimum strength requirement (min 8 characters)
- [ ] Submitting a duplicate email displays a clear inline error message
- [ ] Form shows a loading/spinner state while the request is in flight
- [ ] On successful signup, user is redirected to `/dashboard`
- [ ] All validation errors are shown inline next to the relevant field

## Technical Notes
- Uses `react-hook-form` + `zod` for form state and validation
- Calls `signupAction` (Next.js Server Action) which POSTs to `/api/auth/signup` proxy
- Located at `app/(auth)/signup/page.tsx`
- Component: `features/auth/components/SignupForm.tsx`
- Relates to **BE-US-001** (Signup API)

## Dependencies
- [[BE-US-001]] must be implemented for end-to-end testing
- [[FE-US-006]] (Workspace creation step is part of this flow)
