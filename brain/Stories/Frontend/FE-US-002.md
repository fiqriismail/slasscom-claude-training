---
tags: [frontend]
id: FE-US-002
title: Login, Logout and Persistent Session
status: Draft
priority: P0
prd_ref: AUTH-2
epic: Authentication
story_points: TBD
sprint: TBD
---

## User Story
As a **returning user**, I want to **log in with my email and password and stay logged in across sessions**,  
so that **I do not have to re-authenticate on every visit**.

## Acceptance Criteria
- [ ] Login form accepts email and password
- [ ] Incorrect credentials display a generic error ("Invalid email or password") without revealing which field is wrong
- [ ] On successful login, user is redirected to `/dashboard`
- [ ] Session persists across browser restarts via `httpOnly` refresh token cookie
- [ ] A Logout option in the user menu clears the session and redirects to `/login`
- [ ] Unauthenticated users attempting to access any `/(app)/*` route are redirected to `/login`
- [ ] Expired access tokens are transparently refreshed by middleware without user interruption

## Technical Notes
- Uses `loginAction` (Next.js Server Action)
- Token storage: `access_token` + `refresh_token` as `httpOnly; Secure; SameSite=Lax` cookies
- `middleware.ts` handles token expiry and refresh transparently
- Component: `features/auth/components/LoginForm.tsx`
- Located at `app/(auth)/login/page.tsx`
- Relates to **BE-US-002**

## Dependencies
- [[BE-US-002]] must be implemented for end-to-end testing
