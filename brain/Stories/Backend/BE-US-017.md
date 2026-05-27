---
tags: [backend]
id: BE-US-017
title: Task Assignee Field and Validation
status: Draft
priority: P0
prd_ref: TASK-4
epic: Tasks
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **validate and store a task assignee, triggering a notification on change**,  
so that **task ownership is recorded accurately and assignees are notified**.

## Acceptance Criteria
- [ ] `assignee_id` on `PATCH /api/v1/tasks/{task_id}` validated as a member of the task's workspace
- [ ] Non-member `assignee_id` returns HTTP 400
- [ ] Setting `assignee_id` to a new user triggers `notify_task_assigned` as `BackgroundTask`
- [ ] Setting `assignee_id` to the same user as before does NOT re-trigger the notification
- [ ] Setting `assignee_id` to `null` clears the assignment (no notification)
- [ ] `assignee_id` included in task response with resolved `assignee` object (id, name, email)

## Technical Notes
- `features/tasks/service.py` → `update_task()` compares old vs new `assignee_id` before triggering notification
- `assignee` populated via JOIN on `user` table in task response
- Relates to **FE-US-017**, **BE-US-024**

## Dependencies
- [[BE-US-008]] (workspace membership check for assignee)
- [[BE-US-024]] (notification service)
