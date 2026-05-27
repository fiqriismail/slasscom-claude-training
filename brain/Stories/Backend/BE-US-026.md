---
tags: [backend]
id: BE-US-026
title: Notification Preference (Opt-Out) API
status: Draft
priority: P1
prd_ref: NOTI-3
epic: Notifications
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **store and honour a user's email notification preference**,  
so that **users who opt out do not receive unwanted emails**.

## Acceptance Criteria
- [ ] `User.notifications_enabled` field defaults to `True` on creation
- [ ] `PATCH /api/v1/users/me` with `{ notifications_enabled: boolean }` persists the preference
- [ ] `GET /api/v1/users/me` response includes `notifications_enabled` field
- [ ] All `notifications.service` dispatch functions check `user.notifications_enabled` before making the email provider call
- [ ] Opt-out takes effect immediately for all subsequent notification events

## Technical Notes
- Field already present in `User` model: `notifications_enabled: bool = True`
- Check in `notify_task_assigned()` and `notify_comment_added()`: `if not assignee.notifications_enabled: return`
- Relates to **FE-US-027**

## Dependencies
- [[BE-US-005]] (PATCH /users/me is the update endpoint)
- [[BE-US-024]], [[BE-US-025]] (notifications check this field)
