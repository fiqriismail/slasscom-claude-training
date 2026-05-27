---
tags: [frontend]
id: FE-US-012
title: Edit and Archive Project
status: Draft
priority: P0
prd_ref: PROJ-3
epic: Projects
story_points: TBD
sprint: TBD
---

## User Story
As a **workspace member**, I want to **edit project details and archive projects I no longer need**,  
so that **my workspace stays current and uncluttered**.

## Acceptance Criteria
- [ ] Each project card has a kebab/options menu with "Edit" and "Archive" actions
- [ ] "Edit" opens a pre-filled project form dialog; saving updates the card
- [ ] "Archive" opens a confirmation dialog before proceeding
- [ ] Archived project disappears from the default project list immediately
- [ ] A "Show archived" toggle reveals archived projects with a visual indicator
- [ ] Success toasts shown for both edit and archive actions

## Technical Notes
- Components: `features/projects/components/ProjectMenu.tsx`, `ArchiveConfirm.tsx`
- `useArchiveProject()` and mutation from `useCreateProject` (reused for edit)
- PATCH `/api/v1/projects/{id}` for edit; DELETE (soft) for archive
- Relates to **BE-US-012**

## Dependencies
- [[BE-US-012]] must be implemented
- [[FE-US-011]] (project list is the host)
