---
tags: [backend]
id: BE-US-009
title: Remove Member API
status: Draft
priority: P1
prd_ref: TEAM-4
epic: Workspace
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **allow admins to remove a member from the workspace**,  
so that **former team members lose access immediately**.

## Acceptance Criteria
- [ ] `DELETE /api/v1/workspaces/{id}/members/{user_id}` (admin only)
- [ ] Returns HTTP 403 if requester is not an admin
- [ ] Returns HTTP 400 if admin attempts to remove the workspace owner
- [ ] Deletes the `Member` row for the target user
- [ ] All tasks assigned to the removed user have `assignee_id` set to `null` (bulk update)
- [ ] Returns HTTP 204 on success
- [ ] Returns HTTP 404 if the target user is not a member

## Technical Notes
- `features/workspace/service.py` → `remove_member()`
- Bulk task unassignment: `UPDATE task SET assignee_id = NULL WHERE assignee_id = :user_id AND project.workspace_id = :workspace_id`
- Relates to **FE-US-009**

## Dependencies
- [[BE-US-008]] (admin enforcement)
- [[BE-US-006]] (member record exists)
