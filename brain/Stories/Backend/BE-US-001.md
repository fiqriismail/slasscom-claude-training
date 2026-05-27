---
tags: [backend]
id: BE-US-001
title: User Sign Up API
status: Draft
priority: P0
prd_ref: AUTH-1
epic: Authentication
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **register a new user account via API**,  
so that **users can create an account and access TinyPM**.

## Acceptance Criteria
- [ ] `POST /api/v1/auth/signup` accepts `name`, `email`, `password` in request body
- [ ] Email uniqueness validated; duplicate email returns HTTP 409
- [ ] Password hashed with bcrypt (cost factor 12); plain text never stored
- [ ] `User`, `Workspace`, and `Member` (admin role) records created in a single atomic transaction
- [ ] Email verification token generated and dispatched via `notifications.service` as a `BackgroundTask`
- [ ] Returns HTTP 201 with user data (no password fields in response)
- [ ] Invalid/missing fields return HTTP 422 with field-level detail

## Technical Notes
- `features/users/service.py` → `create_user()`
- `features/workspace/service.py` → `create_workspace()` called within same transaction
- `features/notifications/service.py` → `send_verification_email()` as `BackgroundTask`
- Schema: `features/users/schemas.py` → `UserCreate`, `UserResponse`
- Relates to **FE-US-001**, **BE-US-006**

## Dependencies
- [[BE-US-006]] (workspace creation is co-located in this transaction)
