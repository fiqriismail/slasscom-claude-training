---
tags: [backend]
id: BE-US-011
title: List Projects API
status: Draft
priority: P0
prd_ref: PROJ-2
epic: Projects
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **return all active projects in a workspace**,  
so that **the frontend can render the project list page**.

## Acceptance Criteria
- [ ] `GET /api/v1/workspaces/{workspace_id}/projects` returns list of non-archived projects
- [ ] Archived projects excluded by default; `?include_archived=true` includes them
- [ ] Response per project includes: `id`, `name`, `description`, `colour`, `icon`, `is_archived`, `created_at`, `task_counts`
- [ ] `task_counts` object: `{ todo, in_progress, done, total }`
- [ ] Returns empty list (not 404) if no projects exist
- [ ] Workspace membership validated (HTTP 403 if not a member)

## Technical Notes
- `features/projects/service.py` → `list_projects()`
- `task_counts` computed via SQLAlchemy aggregate subquery (single round-trip)
- Relates to **FE-US-011**, **BE-US-013**

## Dependencies
- [[BE-US-008]] (workspace membership check)
- [[BE-US-013]] (task count aggregation is part of this response)
