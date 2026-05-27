---
tags: [backend]
id: BE-US-005
title: User Profile Update and Delete API
status: Draft
priority: P1
prd_ref: AUTH-5
epic: Authentication
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **allow users to update their profile information and delete their account**,  
so that **users have full control over their personal data**.

## Acceptance Criteria
- [ ] `GET /api/v1/users/me` returns current user profile (name, email, email_verified, notifications_enabled)
- [ ] `PATCH /api/v1/users/me` accepts `name` and/or `current_password` + `new_password`
- [ ] Password change verifies `current_password` before hashing and storing `new_password`; wrong `current_password` returns HTTP 400
- [ ] `DELETE /api/v1/users/me` deletes the user account and all associated workspace/project/task/comment data within the retention policy
- [ ] Delete returns HTTP 204
- [ ] All endpoints require valid access token (HTTP 401 if missing/invalid)

## Technical Notes
- `features/users/service.py` → `get_me()`, `update_user()`, `delete_user()`
- Cascade delete handled at DB level via foreign key constraints or explicit service cleanup
- Relates to **FE-US-005**

## Dependencies
- [[BE-US-002]] (authentication required)
