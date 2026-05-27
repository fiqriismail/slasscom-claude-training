---
tags: [backend]
id: BE-US-012
title: Update and Archive Project API
status: Draft
priority: P0
prd_ref: PROJ-3
epic: Projects
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **allow updating project details and soft-archiving projects**,  
so that **project information stays current and stale projects can be hidden without data loss**.

## Acceptance Criteria
- [ ] `PATCH /api/v1/projects/{project_id}` accepts any subset of `name`, `description`, `colour`, `icon` (partial update)
- [ ] Returns HTTP 200 with updated project object
- [ ] `DELETE /api/v1/projects/{project_id}` sets `is_archived = True` (soft delete); returns HTTP 204
- [ ] Workspace membership validated on both operations
- [ ] `updated_at` timestamp updated on PATCH
- [ ] Returns HTTP 404 if project not found or belongs to a different workspace

## Technical Notes
- `features/projects/service.py` → `update_project()`, `archive_project()`
- Soft delete: `is_archived = True` rather than row deletion
- Relates to **FE-US-012**

## Dependencies
- [[BE-US-011]] (project must exist)
- [[BE-US-008]] (workspace membership)
