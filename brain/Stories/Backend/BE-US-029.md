---
tags: [backend]
id: BE-US-029
title: Tier Limit Enforcement Service
status: Draft
priority: P0
prd_ref: BILL-3
epic: Billing
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **enforce project and task count limits based on the workspace plan**,  
so that **tier boundaries are respected and upgrade prompts are contextual**.

## Acceptance Criteria
- [ ] `check_project_limit(db, workspace_id)` raises HTTP 402 when Free/Starter project cap is reached
- [ ] `check_task_limit(db, project_id)` raises HTTP 402 when Free/Starter task cap is reached
- [ ] HTTP 402 response body: `{ code: "project_limit_reached" | "task_limit_reached", current_plan, limit, upgrade_url: "/billing" }`
- [ ] Pro tier (`None` limits) bypasses all checks
- [ ] Checks are performed before any insert (create project, create task)
- [ ] Counts include only active (non-archived) projects / tasks

## Technical Notes
- `features/billing/service.py` → `check_project_limit()`, `check_task_limit()`
- `TIER_LIMITS` dict from BE-US-027
- Called from `projects/service.py` and `tasks/service.py` pre-insert
- Relates to **FE-US-029**

## Dependencies
- [[BE-US-027]] (TIER_LIMITS and workspace.plan)
- [[BE-US-010]] (calls check_project_limit before insert)
- [[BE-US-014]] (calls check_task_limit before insert)
