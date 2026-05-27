---
tags: [backend]
id: BE-US-019
title: Update and Delete Task API
status: Draft
priority: P0
prd_ref: TASK-6
epic: Tasks
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **allow partial task updates and hard task deletion**,  
so that **task information can be kept current and tasks can be permanently removed**.

## Acceptance Criteria
- [ ] `PATCH /api/v1/tasks/{task_id}` accepts any subset of `title`, `description`, `status`, `assignee_id`, `due_date`
- [ ] Fields not included in the request body are left unchanged (true partial update)
- [ ] `updated_at` timestamp updated on every PATCH
- [ ] Returns HTTP 200 with full updated task object
- [ ] `DELETE /api/v1/tasks/{task_id}` hard-deletes the task and all its comments (cascade)
- [ ] Returns HTTP 204 on successful delete
- [ ] Returns HTTP 404 if task not found or belongs to a different workspace
- [ ] Workspace membership validated on both operations

## Technical Notes
- `features/tasks/service.py` → `update_task()`, `delete_task()`
- Partial update: only update fields explicitly present in request (`model_fields_set` in Pydantic v2)
- Cascade delete for comments via FK constraint or explicit service cleanup
- Relates to **FE-US-019**

## Dependencies
- [[BE-US-014]] (task must exist)
- [[BE-US-008]] (workspace membership)
