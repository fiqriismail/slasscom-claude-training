---
tags: [backend]
id: BE-US-022
title: Create and List Comments API
status: Draft
priority: P0
prd_ref: COMM-1
epic: Comments
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **allow workspace members to post and retrieve comments on tasks**,  
so that **task discussion is captured and accessible in context**.

## Acceptance Criteria
- [ ] `GET /api/v1/tasks/{task_id}/comments` returns comments ordered by `created_at` ascending (oldest first)
- [ ] Each comment in response includes: `id`, `body`, `created_at`, `edited_at`, `author` (id, name, avatar/email)
- [ ] `POST /api/v1/tasks/{task_id}/comments` accepts `body` (required, max 5000 chars)
- [ ] Returns HTTP 201 with full comment object including resolved author
- [ ] Task existence and workspace membership validated on both operations
- [ ] Empty `body` returns HTTP 422

## Technical Notes
- `features/comments/service.py` → `list_comments()`, `create_comment()`
- Author resolved via JOIN on `user` table in response
- `notify_comment_added()` triggered as `BackgroundTask` after create if task has assignee (see BE-US-025)
- Relates to **FE-US-025**

## Dependencies
- [[BE-US-014]] (task must exist)
- [[BE-US-008]] (workspace membership)
- [[BE-US-025]] (notification on create)
