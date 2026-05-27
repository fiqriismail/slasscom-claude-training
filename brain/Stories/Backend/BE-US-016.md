---
tags: [backend]
id: BE-US-016
title: Task Status Field and Validation
status: Draft
priority: P0
prd_ref: TASK-3
epic: Tasks
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **enforce a fixed status enum on tasks**,  
so that **statuses are consistent across all views and features**.

## Acceptance Criteria
- [ ] `TaskStatus` enum defined as: `todo`, `in_progress`, `done`
- [ ] `PATCH /api/v1/tasks/{task_id}` with `status` field validates against enum; invalid value returns HTTP 422
- [ ] `status` field included in all task read responses
- [ ] Default status on creation is `todo`
- [ ] Status stored as a string enum in PostgreSQL

## Technical Notes
- `class TaskStatus(str, Enum)` in `features/tasks/models.py`
- Pydantic validates enum on request; SQLModel stores as string column
- Relates to **FE-US-016**, **BE-US-014**

## Dependencies
- [[BE-US-014]] (status is part of task creation)
