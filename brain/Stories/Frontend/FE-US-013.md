---
tags: [frontend]
id: FE-US-013
title: Project Card Task Count and Status Breakdown
status: Draft
priority: P1
prd_ref: PROJ-4
epic: Projects
story_points: TBD
sprint: TBD
---

## User Story
As a **workspace member**, I want to **see a task count and status breakdown on each project card**,  
so that **I can gauge project health at a glance without opening the project**.

## Acceptance Criteria
- [ ] Each project card displays total task count
- [ ] Status breakdown shown as counts: To Do / In Progress / Done
- [ ] A visual progress bar or indicator reflects the proportion of Done tasks
- [ ] Counts update when tasks change (cache invalidation on task mutations)

## Technical Notes
- `task_counts` object included in the project list API response (see BE-US-013)
- Rendered inside `ProjectCard.tsx`
- No additional API call needed — data comes with the project list RSC fetch
- Relates to **BE-US-013**

## Dependencies
- [[BE-US-013]] must include task_counts in project list response
- [[FE-US-011]] (project list card is the host)
