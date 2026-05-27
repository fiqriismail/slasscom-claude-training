---
tags: [backend]
id: BE-US-006
title: Workspace Creation on Sign Up
status: Draft
priority: P0
prd_ref: TEAM-1
epic: Workspace
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **atomically create a workspace when a user signs up and assign them as admin**,  
so that **every user immediately has a team space with the correct role**.

## Acceptance Criteria
- [ ] Workspace created in the same DB transaction as the user (all-or-nothing)
- [ ] Workspace `slug` auto-generated from workspace name (URL-safe, unique; append suffix on collision)
- [ ] Creating user inserted into `Member` table with `role = admin`
- [ ] Workspace `plan` defaults to `free`
- [ ] Workspace `id` and `name` included in the signup API response
- [ ] Transaction rolls back entirely if any step fails

## Technical Notes
- `features/workspace/service.py` → `create_workspace()` called from `users/service.py` `create_user()`
- Slug generation: lowercase, replace spaces with hyphens, strip special chars
- Relates to **FE-US-006**, **BE-US-001**

## Dependencies
- [[BE-US-001]] (called within signup transaction)
