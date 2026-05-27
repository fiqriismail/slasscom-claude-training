---
tags: [frontend]
id: FE-US-025
title: Comment Thread and Composer
status: Draft
priority: P0
prd_ref: COMM-1
epic: Comments
story_points: TBD
sprint: TBD
---

## User Story
As a **workspace member**, I want to **post comments on a task and read the full comment thread**,  
so that **discussion stays in context rather than scattered across email or chat**.

## Acceptance Criteria
- [ ] Comment thread displayed in the `TaskDetailDrawer`
- [ ] Each comment shows: author avatar, author name, timestamp, and body text
- [ ] `CommentComposer` textarea is pinned at the bottom of the thread
- [ ] Submitting a comment (Enter with Ctrl/Cmd, or Submit button) posts it and appends it to the thread
- [ ] Empty comment body cannot be submitted
- [ ] Loading skeleton shown while comments are fetching
- [ ] Thread scrolls to the newest comment after posting

## Technical Notes
- Components: `features/comments/components/CommentThread.tsx`, `CommentItem.tsx`, `CommentComposer.tsx`
- `useComments(taskId)` hook; `useCreateComment()` mutation
- Relates to **BE-US-022**

## Dependencies
- [[BE-US-022]] must be implemented
- [[FE-US-014]] / [[FE-US-019]] (TaskDetailDrawer hosts the thread)
