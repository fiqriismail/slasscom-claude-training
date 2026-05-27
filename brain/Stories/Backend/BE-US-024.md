---
tags: [backend]
id: BE-US-024
title: Task Assigned Email Notification
status: Draft
priority: P0
prd_ref: NOTI-1
epic: Notifications
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **send an email to a user when a task is assigned to them**,  
so that **they are promptly notified of new responsibilities**.

## Acceptance Criteria
- [ ] Email dispatched as a FastAPI `BackgroundTask` when `assignee_id` is set or changed on task create or update
- [ ] No email sent if the new assignee is the same as the previous assignee
- [ ] No email sent if `assignee_id` is set to `null`
- [ ] Email respects `user.notifications_enabled`; silently skipped if `False`
- [ ] Email uses `notifications/templates/task_assigned.html` Jinja2 template
- [ ] Email includes: task title, project name, link to the task, assigner name
- [ ] Email provider call wrapped in try/except; failure is logged but does not affect the HTTP response

## Technical Notes
- `features/notifications/service.py` → `notify_task_assigned(task, assigner)`
- Called from `features/tasks/service.py` `create_task()` and `update_task()`
- Email sent via `EmailClient` (provider abstraction; configured by `settings.email_provider`)
- Relates to **FE-US-027** (notifications_enabled toggle)

## Dependencies
- [[BE-US-014]] (called from task creation)
- [[BE-US-019]] (called from task update)
- [[BE-US-026]] (notifications_enabled check)
