---
tags: [backend]
id: BE-US-003
title: Password Reset API
status: Draft
priority: P0
prd_ref: AUTH-3
epic: Authentication
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **allow users to reset their password via an emailed token**,  
so that **users can recover account access without admin intervention**.

## Acceptance Criteria
- [ ] `POST /api/v1/auth/password-reset/request` accepts `email`; always returns HTTP 200 regardless of whether email exists (prevents enumeration)
- [ ] If email exists, a short-lived signed token (HMAC-SHA256, 1-hour TTL) is generated, stored in DB, and dispatched via `notifications.service`
- [ ] `POST /api/v1/auth/password-reset/confirm` accepts `token` + `new_password`; validates token expiry and signature
- [ ] On valid token: updates `hashed_password`, invalidates the token (marks as used)
- [ ] Expired or already-used token returns HTTP 400 with a clear error message
- [ ] New password is hashed with bcrypt before storage

## Technical Notes
- `features/users/service.py` → `request_password_reset()`, `confirm_password_reset()`
- Reset token stored in a `password_reset_tokens` table with `token_hash`, `user_id`, `expires_at`, `used_at`
- Relates to **FE-US-003**

## Dependencies
- [[BE-US-001]] (user must exist)
