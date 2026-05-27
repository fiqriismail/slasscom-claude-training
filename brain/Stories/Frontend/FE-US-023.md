---
tags: [frontend]
id: FE-US-023
title: Board (Kanban) View
status: Draft
priority: P0
prd_ref: VIEW-2
epic: Views
story_points: TBD
sprint: TBD
---

## User Story
As a **workspace member**, I want to **view project tasks as a Kanban board with drag-and-drop between status columns**,  
so that **I can visualise work in progress and update task status by dragging cards**.

## Acceptance Criteria
- [ ] Three columns displayed: To Do, In Progress, Done
- [ ] Each column shows task cards with title, assignee avatar, and due date
- [ ] Cards are draggable between columns using mouse or touch
- [ ] Dropping a card into a new column updates the task status immediately (optimistic)
- [ ] A drag overlay shows the card while it is being dragged
- [ ] On drag error, card snaps back to original column and an error toast appears
- [ ] `QuickAddTask` bar creates tasks in the "To Do" column by default

## Technical Notes
- `app/(app)/projects/[projectId]/board/page.tsx` — RSC shell + Client board
- `features/board/components/KanbanBoard.tsx`, `KanbanColumn.tsx`, `KanbanCard.tsx`
- `useBoardDnd(projectId)` hook encapsulates all `@dnd-kit` drag logic and optimistic mutations
- Relates to **BE-US-016** (status PATCH on drop)

## Dependencies
- [[BE-US-016]] (status update on drop)
- [[FE-US-016]] (status logic shared)
- [[FE-US-015]] (quick add bar)
