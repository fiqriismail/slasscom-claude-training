---
tags: [frontend]
id: FE-US-020
title: Filter and Sort Tasks
status: Draft
priority: P1
prd_ref: TASK-7
epic: Tasks
story_points: TBD
sprint: TBD
---

## User Story
As a **workspace member**, I want to **filter tasks by assignee, status, and due date, and sort by due date or created date**,  
so that **I can focus on the tasks most relevant to me**.

## Acceptance Criteria
- [ ] Filter bar above the task list with dropdowns for: Assignee, Status, Due Date range
- [ ] Sort control offers "Due date" (ascending) and "Created" (descending) options
- [ ] Filters apply immediately without a submit button
- [ ] Active filters displayed as removable chips/badges below the filter bar
- [ ] "Clear all filters" button visible when any filter is active
- [ ] Filter state reflected in URL query params (shareable/bookmarkable)
- [ ] Filters work in both list and board views

## Technical Notes
- Filter state stored in URL search params via Next.js `useSearchParams`
- Params passed to `useTasks(projectId, filters)` hook
- Relates to **BE-US-020**

## Dependencies
- [[BE-US-020]] must support filter query params
- [[FE-US-022]] (list view host)
- [[FE-US-023]] (board view host)
