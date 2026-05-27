---
tags: [frontend]
id: FE-US-021
title: My Tasks View
status: Draft
priority: P1
prd_ref: TASK-8
epic: Tasks
story_points: TBD
sprint: TBD
---

## User Story
As a **workspace member**, I want to **see all tasks assigned to me across all projects in one view**,  
so that **I always know exactly what I need to work on**.

## Acceptance Criteria
- [ ] `/dashboard` page shows all tasks assigned to the currently logged-in user
- [ ] Tasks are grouped or tagged by their parent project name
- [ ] Each task shows status, title, project name, and due date
- [ ] Clicking a task opens the `TaskDetailDrawer` for that task
- [ ] Clicking the project name navigates to that project
- [ ] Same filter and sort controls as the project task list
- [ ] Empty state shown with a friendly message when no tasks are assigned

## Technical Notes
- `app/(app)/dashboard/page.tsx` — React Server Component
- `serverFetch` calls `GET /api/v1/users/me/tasks`
- Renders `features/tasks/components/TaskRow.tsx` components with project context
- Relates to **BE-US-021**

## Dependencies
- [[BE-US-021]] must be implemented
- [[FE-US-022]] (TaskRow component shared with list view)
