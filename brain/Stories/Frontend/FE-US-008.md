---
tags: [frontend]
id: FE-US-008
title: Role Display and Access Control
status: Draft
priority: P0
prd_ref: TEAM-3
epic: Workspace
story_points: TBD
sprint: TBD
---

## User Story
As a **workspace admin**, I want **admin-only actions to be visually distinct and inaccessible to regular members**,  
so that **members cannot accidentally or intentionally perform privileged operations**.

## Acceptance Criteria
- [ ] Member list shows each member's role (Admin / Member) as a badge
- [ ] Admin-only UI elements (Invite, Remove, Billing, Workspace Settings edit) are hidden from Members
- [ ] Members attempting to access admin-only routes are shown an unauthorised message or redirected
- [ ] The current user's own role is available via `useSession()` hook throughout the app

## Technical Notes
- `useSession()` in `features/auth/hooks/` decodes role from JWT cookie
- Conditional rendering: `{session.role === 'admin' && <AdminAction />}`
- Relates to **BE-US-008**

## Dependencies
- [[FE-US-002]] (session hook provides role)
- [[BE-US-008]] (server enforces role; UI is defence-in-depth only)
