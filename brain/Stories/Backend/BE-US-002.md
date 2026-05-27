---
tags: [backend]
id: BE-US-002
title: Login, Logout and Token Refresh API
status: Draft
priority: P0
prd_ref: AUTH-2
epic: Authentication
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **issue JWT tokens on login and support secure logout and token rotation on refresh**,  
so that **user sessions are stateless, secure, and resilient**.

## Acceptance Criteria
- [ ] `POST /api/v1/auth/login` verifies email + bcrypt password; returns `access_token` (15 min) + `refresh_token` (7 days) on success
- [ ] Failed login (wrong email or password) returns HTTP 401 with generic message (no field-level detail)
- [ ] `POST /api/v1/auth/refresh` validates `refresh_token` `jti` claim; issues new token pair; marks old `jti` as revoked in `revoked_tokens` table
- [ ] Using a revoked refresh token returns HTTP 401
- [ ] `POST /api/v1/auth/logout` marks the presented refresh token `jti` as revoked; returns HTTP 204
- [ ] Both tokens use HS256 algorithm; access token payload includes `sub`, `workspace_id`, `role`, `exp`

## Technical Notes
- `features/auth/service.py` → `login()`, `refresh_tokens()`, `logout()`
- `core/security.py` → `create_access_token()`, `create_refresh_token()`, `verify_token()`
- `revoked_tokens` table stores `jti` + `expires_at` for cleanup
- Relates to **FE-US-002**

## Dependencies
- [[BE-US-001]] (user must exist)
