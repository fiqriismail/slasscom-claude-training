---
tags: [backend]
id: BE-US-007
title: Member Invitation API
status: Draft
priority: P0
prd_ref: TEAM-2
epic: Workspace
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **create and accept workspace invitations so new members can join**,  
so that **teams can grow without sharing credentials**.

## Acceptance Criteria
- [ ] `POST /api/v1/workspaces/{id}/invitations` (admin only) creates `Invitation` record with UUID token and 7-day expiry
- [ ] Invitation email dispatched via `notifications.service` as `BackgroundTask`
- [ ] Inviting an email already in the workspace returns HTTP 400
- [ ] Inviting an email with a pending invitation returns HTTP 400 (duplicate invite)
- [ ] `GET /api/v1/invitations/{token}/accept` validates token expiry; creates `Member` record; marks `accepted_at`
- [ ] Accepting an expired token returns HTTP 400
- [ ] `GET /api/v1/workspaces/{id}/invitations` (admin only) lists pending invitations

## Technical Notes
- `features/workspace/service.py` → `create_invitation()`, `accept_invitation()`, `list_invitations()`
- Token stored as UUID in `Invitation.token` (indexed)
- Relates to **FE-US-007**, **BE-US-031** (token acceptance handled there)

## Dependencies
- [[BE-US-006]] (workspace must exist)
- [[BE-US-008]] (admin role enforcement)
