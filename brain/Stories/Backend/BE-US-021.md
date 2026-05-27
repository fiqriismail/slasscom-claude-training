---
tags: [backend]
id: BE-US-021
title: My Tasks API (Cross-Project)
status: Draft
priority: P1
prd_ref: TASK-8
epic: Tasks
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **return all tasks assigned to the current user across their workspace**,  
so that **the My Tasks dashboard view is populated with a single API call**.

## Acceptance Criteria
- [ ] `GET /api/v1/users/me/tasks` returns all tasks where `assignee_id = current_user.id` within the user's workspace
- [ ] Response per task includes: all task fields plus `project_id`, `project_name`
- [ ] Supports same filter and sort query params as project task list (BE-US-020)
- [ ] Cursor-based pagination with same interface
- [ ] Returns empty list if no tasks assigned
- [ ] Workspace scoped — only returns tasks from the user's own workspace

## Technical Notes
- `features/users/service.py` → `get_my_tasks()` or `features/tasks/service.py` with `assignee_id` filter + workspace scope
- JOIN `task` → `project` to include `project_name`
- Relates to **FE-US-021**

## Dependencies
- [[BE-US-020]] (reuses filter/sort infrastructure)
- [[BE-US-008]] (workspace scoping)
