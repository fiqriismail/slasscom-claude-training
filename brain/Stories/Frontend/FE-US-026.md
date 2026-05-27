---
tags: [frontend]
id: FE-US-026
title: Edit and Delete Own Comment
status: Draft
priority: P1
prd_ref: COMM-2
epic: Comments
story_points: TBD
sprint: TBD
---

## User Story
As a **comment author**, I want to **edit and delete my own comments**,  
so that **I can correct mistakes or remove outdated information**.

## Acceptance Criteria
- [ ] Edit and Delete options visible only on comments authored by the current user (via comment menu / kebab)
- [ ] Clicking "Edit" replaces the comment body with an inline editable form
- [ ] "Cancel" discards changes and restores original text
- [ ] "Save" updates the comment and shows an "(edited)" label with timestamp
- [ ] Clicking "Delete" shows a confirmation before removing the comment
- [ ] Deleted comment removed from thread immediately

## Technical Notes
- Component: `features/comments/components/CommentEditForm.tsx`
- Author check via `useSession().id === comment.author_id`
- `useEditComment()` and `useDeleteComment()` mutations
- Relates to **BE-US-023**

## Dependencies
- [[BE-US-023]] must be implemented
- [[FE-US-025]] (comment thread hosts edit/delete controls)
