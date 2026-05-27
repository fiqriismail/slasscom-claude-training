---
tags: [frontend]
id: FE-US-016
title: Task Status Select
status: Draft
priority: P0
prd_ref: TASK-3
epic: Tasks
story_points: TBD
sprint: TBD
---

## User Story
As a **workspace member**, I want to **change a task's status between To Do, In Progress, and Done**,  
so that **the board and list always reflect the true state of each work item**.

## Acceptance Criteria
- [ ] Status is displayed as a coloured badge/chip on the task row and card
- [ ] Clicking the status opens a dropdown with the three status options
- [ ] Selecting a new status updates the task immediately (optimistic update)
- [ ] In board view, changing status moves the card to the correct column
- [ ] Rollback and error toast shown if the API call fails

## Technical Notes
- Component: `features/tasks/components/TaskStatusSelect.tsx`
- `useUpdateTask()` mutation with optimistic update pattern
- Status colour map: todo=grey, in_progress=blue, done=green
- Relates to **BE-US-016**

## Dependencies
- [[BE-US-016]] must be implemented
