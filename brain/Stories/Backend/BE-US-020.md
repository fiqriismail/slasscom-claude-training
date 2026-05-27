---
tags: [backend]
id: BE-US-020
title: Task Filter and Sort Query Parameters
status: Draft
priority: P1
prd_ref: TASK-7
epic: Tasks
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **support filtering and sorting on the task list endpoint**,  
so that **clients can retrieve targeted subsets of tasks efficiently**.

## Acceptance Criteria
- [ ] `GET /api/v1/projects/{project_id}/tasks` supports: `?assignee_id=`, `?status=`, `?due_before=YYYY-MM-DD`, `?sort_by=due_date|created_at`, `?cursor=`, `?limit=` (default 50, max 100)
- [ ] Multiple filters combinable in a single request
- [ ] Invalid `status` value returns HTTP 422
- [ ] Cursor-based pagination: `cursor` is an opaque value (task ID or encoded cursor); response includes `next_cursor` if more results exist
- [ ] Default sort: `created_at` descending

## Technical Notes
- `features/tasks/service.py` → `list_tasks()` with dynamic SQLAlchemy `where()` composition
- Cursor encodes `(sort_value, task_id)` to handle sort tie-breaking
- Relates to **FE-US-020**, **BE-US-021**

## Dependencies
- [[BE-US-014]] (task model)
- [[BE-US-016]], [[BE-US-018]] (status and due_date fields used in filters)
