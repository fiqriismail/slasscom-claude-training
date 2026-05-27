---
tags: [frontend]
id: FE-US-009
title: Remove Member from Workspace
status: Draft
priority: P1
prd_ref: TEAM-4
epic: Workspace
story_points: TBD
sprint: TBD
---

## User Story
As a **workspace admin**, I want to **remove a member from the workspace**,  
so that **former team members lose access immediately**.

## Acceptance Criteria
- [ ] Each row in the member list has a "Remove" action (admin only, not shown for self)
- [ ] Clicking "Remove" opens a confirmation dialog naming the member
- [ ] Confirming removes the member and updates the list optimistically
- [ ] A success toast confirms the removal
- [ ] Removed member's tasks are retained but shown as "Unassigned"
- [ ] Admin cannot remove themselves via this flow

## Technical Notes
- Component: `features/workspace/components/RemoveMemberConfirm.tsx`
- DELETE `/api/v1/workspaces/{id}/members/{user_id}`
- `useRemoveMember()` hook with TanStack Query mutation
- Relates to **BE-US-009**

## Dependencies
- [[BE-US-009]] must be implemented
- [[FE-US-008]] (admin role gate controls visibility)
