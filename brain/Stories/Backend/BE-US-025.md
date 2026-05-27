---
tags: [backend]
id: BE-US-025
title: Comment Added Email Notification
status: Draft
priority: P1
prd_ref: NOTI-2
epic: Notifications
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **email a task's assignee when a new comment is posted**,  
so that **they are kept informed about ongoing discussion**.

## Acceptance Criteria
- [ ] Email dispatched as a `BackgroundTask` when a comment is created and the task has an assignee
- [ ] No email sent if the commenter is the same person as the task assignee
- [ ] No email sent if the task has no assignee
- [ ] Email respects `user.notifications_enabled` for the assignee; silently skipped if `False`
- [ ] Email uses `notifications/templates/comment_added.html` Jinja2 template
- [ ] Email includes: comment excerpt (first 200 chars), task title, commenter name, link to the task
- [ ] Provider call failure logged but does not affect HTTP response

## Technical Notes
- `features/notifications/service.py` → `notify_comment_added(comment, task)`
- Called from `features/comments/service.py` `create_comment()`
- Relates to **FE-US-027**

## Dependencies
- [[BE-US-022]] (called from comment creation)
- [[BE-US-026]] (notifications_enabled check)
