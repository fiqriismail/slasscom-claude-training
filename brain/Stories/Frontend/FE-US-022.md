---
tags: [frontend]
id: FE-US-022
title: List View
status: Draft
priority: P0
prd_ref: VIEW-1
epic: Views
story_points: TBD
sprint: TBD
---

## User Story
As a **workspace member**, I want to **view project tasks as a scannable table with inline editing**,  
so that **I can quickly review and update many tasks at once without opening each one**.

## Acceptance Criteria
- [ ] Tasks displayed as rows with columns: status, title, assignee, due date
- [ ] Rows support inline status change (FE-US-016) and assignee change (FE-US-017)
- [ ] Clicking a task title opens the `TaskDetailDrawer` for full editing
- [ ] `QuickAddTask` bar pinned above the table
- [ ] Responsive column display: title always visible, secondary columns collapse on smaller screens
- [ ] Loading skeleton shown while initial data loads

## Technical Notes
- `app/(app)/projects/[projectId]/list/page.tsx` — RSC shell with Client table
- Table component: shadcn/ui `Table` wrapping `features/tasks/components/TaskRow.tsx`
- Initial task data passed from RSC to Client via `initialData` prop
- Relates to **BE-US-014**, **BE-US-016**, **BE-US-017**

## Dependencies
- [[FE-US-016]] (status select)
- [[FE-US-017]] (assignee select)
- [[FE-US-018]] (due date display)
- [[FE-US-019]] (inline edit)
- [[FE-US-015]] (quick add bar)
