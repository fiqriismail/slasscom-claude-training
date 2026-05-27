---
tags: [frontend]
id: FE-US-015
title: Quick Add Task Bar
status: Draft
priority: P0
prd_ref: TASK-2
epic: Tasks
story_points: TBD
sprint: TBD
---

## User Story
As a **workspace member**, I want to **quickly add a task by typing a title and pressing Enter**,  
so that **I can capture work in one step without a dialog or extra clicks**.

## Acceptance Criteria
- [ ] A `QuickAddTask` input bar is pinned at the top of both list and board views
- [ ] Pressing Enter (or clicking Add) creates the task with just the title
- [ ] New task appears immediately in the view (optimistic update)
- [ ] Input field clears and retains focus after successful creation
- [ ] Empty input is ignored (no API call)
- [ ] Error toast shown if creation fails; optimistic task removed

## Technical Notes
- Component: `features/tasks/components/QuickAddTask.tsx`
- Calls `useCreateTask()` with `{ title }` only; all other fields default server-side
- Optimistic insert at top of list / top of "To Do" column
- Relates to **BE-US-015**

## Dependencies
- [[BE-US-015]] (title-only task creation)
- [[FE-US-022]] (list view host)
- [[FE-US-023]] (board view host)
