---
tags: [frontend]
id: FE-US-005
title: Profile Edit and Account Deletion
status: Draft
priority: P1
prd_ref: AUTH-5
epic: Authentication
story_points: TBD
sprint: TBD
---

## User Story
As a **registered user**, I want to **edit my name and password and delete my account**,  
so that **I have full control over my personal information and data**.

## Acceptance Criteria
- [ ] `/settings` page displays current name and email (email read-only)
- [ ] User can update their name; changes saved with a success toast
- [ ] Password change form requires current password, new password, and confirmation
- [ ] Mismatched new password / confirmation shows an inline error
- [ ] Incorrect current password returns a clear error message
- [ ] "Delete Account" button opens a confirmation dialog requiring the user to type their email to confirm
- [ ] On successful deletion, session is cleared and user is redirected to `/login`

## Technical Notes
- Located at `app/(app)/settings/page.tsx`
- Uses `react-hook-form` for both name and password forms
- PATCH `/api/v1/users/me` for updates; DELETE `/api/v1/users/me` for deletion
- Relates to **BE-US-005**

## Dependencies
- [[BE-US-005]] must be implemented
