---
tags: [backend]
id: BE-US-014
title: Create Task API
status: Draft
priority: P0
prd_ref: TASK-1
epic: Tasks
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **allow workspace members to create tasks within a project**,  
so that **work items can be tracked with full detail**.

## Acceptance Criteria
- [ ] `POST /api/v1/projects/{project_id}/tasks` accepts `title` (required), `description`, `status`, `assignee_id`, `due_date`
- [ ] `title` required; missing title returns HTTP 422
- [ ] `status` defaults to `todo` if not provided
- [ ] `assignee_id` validated as a member of the same workspace; invalid assignee returns HTTP 400
- [ ] Tier task limit checked before insert; exceeding limit returns HTTP 402
- [ ] Returns HTTP 201 with full task object
- [ ] If `assignee_id` is set, task assignment notification dispatched as `BackgroundTask`
- [ ] Project workspace membership validated

## Technical Notes
- `features/tasks/service.py` → `create_task()`
- `billing.service.check_task_limit()` called pre-insert
- `notifications.service.notify_task_assigned()` as `BackgroundTask` if assignee set
- Relates to **FE-US-014**

## Dependencies
- [[BE-US-010]] (project must exist)
- [[BE-US-029]] (tier limit enforcement)
- [[BE-US-024]] (notification trigger)
