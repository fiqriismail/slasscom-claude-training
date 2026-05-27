---
tags: [backend]
id: BE-US-023
title: Edit and Delete Comment API
status: Draft
priority: P1
prd_ref: COMM-2
epic: Comments
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **allow comment authors to edit and delete their own comments**,  
so that **mistakes can be corrected and outdated content removed**.

## Acceptance Criteria
- [ ] `PATCH /api/v1/comments/{comment_id}` accepts `body` (required); returns HTTP 200 with updated comment
- [ ] Only the comment's `author_id` matching `current_user.id` may edit; others receive HTTP 403
- [ ] `edited_at` timestamp set to current UTC time on edit
- [ ] `DELETE /api/v1/comments/{comment_id}` hard-deletes the comment; returns HTTP 204
- [ ] Same author-only permission applies to delete (HTTP 403 for non-authors)
- [ ] Returns HTTP 404 if comment not found or belongs to a different workspace

## Technical Notes
- `features/comments/service.py` → `update_comment()`, `delete_comment()`
- Author ownership check: `if comment.author_id != current_user.id: raise HTTPException(403)`
- Relates to **FE-US-026**

## Dependencies
- [[BE-US-022]] (comment must exist)
- [[BE-US-002]] (authentication required for current_user)
