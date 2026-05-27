---
tags: [frontend]
id: FE-US-007
title: Invite Members to Workspace
status: Draft
priority: P0
prd_ref: TEAM-2
epic: Workspace
story_points: TBD
sprint: TBD
---

## User Story
As a **workspace admin**, I want to **invite team members by email**,  
so that **colleagues can join the workspace and collaborate on projects**.

## Acceptance Criteria
- [ ] "Invite Member" button visible on `/settings/workspace` (admin only)
- [ ] Clicking opens an `InviteModal` with an email input field
- [ ] Submitting sends the invitation and shows a success toast
- [ ] Inviting an email that is already a member shows an inline error
- [ ] Pending invitations are listed on the workspace settings page with status "Pending"
- [ ] Invited user receives an email with an accept link

## Technical Notes
- Component: `features/workspace/components/InviteModal.tsx`
- POST `/api/v1/workspaces/{id}/invitations`
- `useInvite()` hook handles mutation and cache invalidation
- Relates to **BE-US-007**, **FE-US-031** (acceptance page handles the invitee flow)

## Dependencies
- [[BE-US-007]] must be implemented
- [[FE-US-008]] (admin role gate controls visibility)
