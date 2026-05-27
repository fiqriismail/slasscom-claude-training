---
tags: [backend]
id: BE-US-008
title: Role Enforcement (Admin and Member)
status: Draft
priority: P0
prd_ref: TEAM-3
epic: Workspace
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **enforce Admin/Member role restrictions on protected endpoints**,  
so that **only authorised users can perform privileged operations**.

## Acceptance Criteria
- [ ] `require_admin` dependency in `core/dependencies.py` raises HTTP 403 if the current member's role is not `admin`
- [ ] Admin-only endpoints: invite member, remove member, update workspace settings, all billing endpoints
- [ ] Role is embedded in the JWT `access_token` payload as `role` claim
- [ ] `get_workspace_member` dependency validates that the current user is a member of the workspace being accessed (HTTP 403 if not)
- [ ] Non-member with valid token cannot access any workspace data

## Technical Notes
- `core/dependencies.py` → `require_admin`, `get_workspace_member`, `get_current_user`
- JWT payload: `{ sub: user_id, workspace_id, role, exp }`
- Relates to **FE-US-008**

## Dependencies
- [[BE-US-002]] (JWT issued with role claim)
- [[BE-US-006]] (member record created on signup)
