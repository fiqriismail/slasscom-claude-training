---
tags: [backend]
id: BE-US-010
title: Create Project API
status: Draft
priority: P0
prd_ref: PROJ-1
epic: Projects
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **allow workspace members to create projects via API**,  
so that **work can be organised into named containers**.

## Acceptance Criteria
- [ ] `POST /api/v1/workspaces/{workspace_id}/projects` accepts `name` (required), `description`, `colour`, `icon`
- [ ] `name` is required; missing name returns HTTP 422
- [ ] Tier project limit checked before insert; exceeding limit returns HTTP 402 with `{ code, current_plan, limit, upgrade_url }`
- [ ] Returns HTTP 201 with full project object on success
- [ ] Workspace membership validated (HTTP 403 if not a member)
- [ ] `created_by` set to the current user's ID

## Technical Notes
- `features/projects/service.py` → `create_project()`
- `features/billing/service.py` → `check_project_limit()` called pre-insert
- Schema: `features/projects/schemas.py` → `ProjectCreate`, `ProjectResponse`
- Relates to **FE-US-010**

## Dependencies
- [[BE-US-008]] (workspace membership check)
- [[BE-US-027]] (free tier default)
- [[BE-US-029]] (tier limit enforcement)
