---
tags: [backend]
id: BE-US-015
title: Quick-Add Task Support (Title Only)
status: Draft
priority: P0
prd_ref: TASK-2
epic: Tasks
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **accept a task creation request with only a title provided**,  
so that **the quick-add flow works without requiring additional fields**.

## Acceptance Criteria
- [ ] Same `POST /api/v1/projects/{project_id}/tasks` endpoint used — no separate endpoint needed
- [ ] When only `title` is provided, all other fields default: `status=todo`, `description=null`, `assignee_id=null`, `due_date=null`
- [ ] Returns HTTP 201 with full task object containing defaults
- [ ] No additional validation beyond title being present

## Technical Notes
- Covered by **BE-US-014** through Pydantic schema optional fields with defaults
- `TaskCreate` schema: `title: str`, all other fields `Optional` with default `None` or `TaskStatus.todo`
- No separate service function needed
- Relates to **FE-US-015**

## Dependencies
- [[BE-US-014]] (same endpoint, schema defaults handle this)
