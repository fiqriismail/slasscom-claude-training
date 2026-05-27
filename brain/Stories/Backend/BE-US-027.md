---
tags: [backend]
id: BE-US-027
title: Free Tier Default on Workspace Creation
status: Draft
priority: P0
prd_ref: BILL-1
epic: Billing
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **automatically assign new workspaces to the Free tier**,  
so that **users can start using TinyPM without any payment**.

## Acceptance Criteria
- [ ] `Workspace.plan` defaults to `Plan.free` on creation — no payment or action required
- [ ] Free tier limits applied immediately: 2 active projects, 50 tasks per project, up to 10 members
- [ ] Limits defined in `TIER_LIMITS` constant in `features/billing/service.py`
- [ ] `TIER_LIMITS` structure: `{ free: { projects: 2, tasks_per_project: 50 }, starter: { projects: 15, tasks_per_project: 500 }, pro: { projects: None, tasks_per_project: None } }`

## Technical Notes
- `Workspace.plan: Plan = Plan.free` in `features/workspace/models.py`
- `TIER_LIMITS` dict used by `check_project_limit()` and `check_task_limit()`
- Relates to **FE-US-028** (upgrade from free)

## Dependencies
- [[BE-US-006]] (workspace creation)
- [[BE-US-029]] (limit enforcement uses this default)
