---
tags: [frontend]
id: FE-US-027
title: Email Notification Toggle in Settings
status: Draft
priority: P1
prd_ref: NOTI-3
epic: Notifications
story_points: TBD
sprint: TBD
---

## User Story
As a **workspace member**, I want to **turn email notifications on or off in my settings**,  
so that **I can control how often I receive emails from TinyPM**.

## Acceptance Criteria
- [ ] `/settings` page shows an "Email notifications" section with an on/off toggle
- [ ] Toggle reflects the current value from the user profile (`notifications_enabled`)
- [ ] Toggling saves immediately and shows a success toast
- [ ] Preference persists across sessions
- [ ] When disabled, no notification emails are sent for task assignments or comments

## Technical Notes
- shadcn/ui `Switch` component in `app/(app)/settings/page.tsx`
- PATCH `/api/v1/users/me` with `{ notifications_enabled: boolean }`
- `useUpdateUser()` mutation with optimistic toggle state
- Relates to **BE-US-026**

## Dependencies
- [[BE-US-026]] must be implemented
- [[FE-US-005]] (settings page is the host)
