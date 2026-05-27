---
tags: [backend]
id: BE-US-013
title: Project Task Count and Status Aggregation
status: Draft
priority: P1
prd_ref: PROJ-4
epic: Projects
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **include task count and status breakdown in the project list response**,  
so that **the frontend can display health indicators without a separate API call**.

## Acceptance Criteria
- [ ] `task_counts` field included in each project object returned by the list endpoint
- [ ] Counts: `{ todo: int, in_progress: int, done: int, total: int }`
- [ ] Counts include only non-archived/active tasks
- [ ] Computed in a single DB query (no N+1) via aggregate subquery or GROUP BY
- [ ] Counts are 0 (not null) for projects with no tasks

## Technical Notes
- Implemented as a correlated subquery or LEFT JOIN with GROUP BY on `task.status` in `list_projects()`
- SQLAlchemy `func.count()` + `case()` for conditional counts
- Relates to **FE-US-013**, **BE-US-011**

## Dependencies
- [[BE-US-011]] (aggregation added to list query)
- [[BE-US-014]] (task model must exist)
