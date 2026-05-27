---
tags: [frontend]
id: FE-US-017
title: Assignee Select
status: Draft
priority: P0
prd_ref: TASK-4
epic: Tasks
story_points: TBD
sprint: TBD
---

## User Story
As a **workspace member**, I want to **assign a task to a workspace member or clear the assignment**,  
so that **task ownership is clear and visible to the whole team**.

## Acceptance Criteria
- [ ] Assignee field on task row shows member avatar + name or "Unassigned" placeholder
- [ ] Clicking opens a searchable member picker listing all workspace members
- [ ] Selecting a member saves the assignment immediately
- [ ] "Unassigned" option clears the assignee
- [ ] Selected assignee's avatar is shown as confirmation
- [ ] Assignment update reflected in My Tasks view for the relevant user

## Technical Notes
- Component: `features/tasks/components/AssigneeSelect.tsx`
- Workspace members fetched via `useMembers()` hook
- `useUpdateTask()` mutation with `{ assignee_id }` payload
- Relates to **BE-US-017**

## Dependencies
- [[BE-US-017]] must be implemented
- [[FE-US-007]] / [[FE-US-009]] (member list is source of truth)
