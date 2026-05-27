---
tags: [backend]
id: BE-US-018
title: Task Due Date Field
status: Draft
priority: P0
prd_ref: TASK-5
epic: Tasks
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **store and return due dates on tasks**,  
so that **deadlines are tracked and filterable, and the future Calendar view has the data it needs**.

## Acceptance Criteria
- [ ] `due_date` field accepts ISO 8601 date string (`YYYY-MM-DD`), not datetime
- [ ] Stored as a `DATE` column in PostgreSQL
- [ ] Returned as `YYYY-MM-DD` string in all task responses
- [ ] `due_date` can be set to `null` to clear it
- [ ] Task list endpoint supports `?due_before=YYYY-MM-DD` filter (see BE-US-020)
- [ ] Invalid date format returns HTTP 422

## Technical Notes
- `Task.due_date: date | None` in `features/tasks/models.py`
- Pydantic coerces ISO string to `date` object automatically
- Relates to **FE-US-018**, **BE-US-020**

## Dependencies
- [[BE-US-014]] (due_date is part of task model)
