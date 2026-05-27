---
tags: [frontend]
id: FE-US-014
title: Create Task Form (Full)
status: Draft
priority: P0
prd_ref: TASK-1
epic: Tasks
story_points: TBD
sprint: TBD
---

## User Story
As a **workspace member**, I want to **create a task with a title, description, assignee, due date, and status**,  
so that **work items are fully documented from the start**.

## Acceptance Criteria
- [ ] Task creation accessible from list and board views via a "New Task" or "+" button
- [ ] Form includes: title (required), description (optional), status (default: To Do), assignee (optional), due date (optional)
- [ ] Empty title shows an inline validation error on submit
- [ ] On success, the new task appears in the current view without a full page reload
- [ ] If task limit is reached, the form shows an upgrade prompt (402 response)
- [ ] Assignee picker shows workspace members only

## Technical Notes
- Component: `features/tasks/components/TaskDetailDrawer.tsx` (used for both create and edit)
- `useCreateTask()` mutation hook
- Assignee list from `useWorkspace()` or `useMembers()` hook
- Relates to **BE-US-014**

## Dependencies
- [[BE-US-014]] must be implemented
- [[FE-US-029]] (tier limit handling)
- [[FE-US-017]] (assignee select component)
- [[FE-US-018]] (due date picker component)
