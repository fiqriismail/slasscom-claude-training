---
tags: [frontend]
id: FE-US-018
title: Due Date Picker
status: Draft
priority: P0
prd_ref: TASK-5
epic: Tasks
story_points: TBD
sprint: TBD
---

## User Story
As a **workspace member**, I want to **set and clear a due date on a task**,  
so that **deadlines are visible to everyone and overdue tasks are highlighted**.

## Acceptance Criteria
- [ ] Due date field shown on task row and task detail drawer
- [ ] Clicking opens a calendar date picker
- [ ] Selected date displayed in a human-readable format (e.g. "30 May")
- [ ] Overdue dates (past today) are displayed in red
- [ ] Due date can be cleared (set to null) via a clear/reset button
- [ ] Saving updates the task immediately

## Technical Notes
- Component: `features/tasks/components/DueDatePicker.tsx`
- Uses shadcn/ui `Popover` + `Calendar`
- `date-fns` for date formatting and overdue detection
- `useUpdateTask()` mutation with `{ due_date }` payload
- Relates to **BE-US-018**

## Dependencies
- [[BE-US-018]] must be implemented
