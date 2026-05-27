---
tags: [frontend]
id: FE-US-019
title: Inline Edit and Delete Task
status: Draft
priority: P0
prd_ref: TASK-6
epic: Tasks
story_points: TBD
sprint: TBD
---

## User Story
As a **workspace member**, I want to **edit task fields inline in the list and delete tasks with a confirmation step**,  
so that **updates are fast and accidental deletions are prevented**.

## Acceptance Criteria
- [ ] Task title in list view is editable by clicking on it; pressing Enter or blurring saves the change
- [ ] Pressing Escape cancels the inline edit and restores original title
- [ ] Full task edit available in `TaskDetailDrawer` (all fields)
- [ ] Task row / card has a context menu with a "Delete" option
- [ ] Delete shows a confirmation dialog before proceeding
- [ ] Deleted task is removed from view immediately (optimistic removal)
- [ ] Error toast and task restoration if delete fails

## Technical Notes
- Component: `features/tasks/components/TaskInlineEdit.tsx`
- `useUpdateTask()` for edits; `useDeleteTask()` for deletion
- `TaskDetailDrawer` reused from FE-US-014
- Relates to **BE-US-019**

## Dependencies
- [[BE-US-019]] must be implemented
- [[FE-US-014]] (detail drawer reused for full edit)
