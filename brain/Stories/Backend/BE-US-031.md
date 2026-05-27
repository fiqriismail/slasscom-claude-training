---
tags: [backend]
id: BE-US-031
title: Accept Workspace Invitation API
status: Draft
priority: P0
prd_ref: TEAM-2
epic: Workspace
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **validate and accept a workspace invitation token**,  
so that **an invited user can join the workspace as a member**.

## Acceptance Criteria
- [ ] `GET /api/v1/invitations/{token}` returns workspace name, inviter name, and expiry for display purposes
- [ ] `POST /api/v1/invitations/{token}/accept` validates the token and creates a `Member` record for the authenticated user
- [ ] Expired tokens (> 7 days) return HTTP 410 Gone with a clear error message
- [ ] Already-used or invalid tokens return HTTP 409 Conflict
- [ ] Accepting an invitation sets `Invitation.status` to `accepted` atomically with member creation
- [ ] User cannot accept an invitation if they are already a member of the workspace (HTTP 409)
- [ ] Returns HTTP 200 with workspace summary on success

## Technical Notes
- `features/workspace/router.py` → `GET /api/v1/invitations/{token}` and `POST /api/v1/invitations/{token}/accept`
- `features/workspace/service.py` → `get_invitation_by_token()` and `accept_invitation(token, user_id)`
- `Invitation` model fields: `token` (UUID), `email`, `workspace_id`, `invited_by`, `status` (pending/accepted/expired), `expires_at`
- Token generated in `BE-US-007`; accepted here in the same `Invitation` table
- Unauthenticated requests to `POST` return HTTP 401; frontend redirects to login with `?next=/invite/{token}`
- Relates to **FE-US-031**, **BE-US-007**

## Dependencies
- [[BE-US-007]] (invitation record and token created here)
- [[BE-US-008]] (member record must satisfy workspace membership model)
- [[BE-US-002]] (JWT authentication required to identify the accepting user)
