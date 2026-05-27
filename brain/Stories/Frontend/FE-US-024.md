---
tags: [frontend]
id: FE-US-024
title: View Switching and Preference
status: Draft
priority: P0
prd_ref: VIEW-3
epic: Views
story_points: TBD
sprint: TBD
---

## User Story
As a **workspace member**, I want to **switch between List and Board views and have my preference remembered**,  
so that **I always open a project in the view I prefer without reconfiguring it each time**.

## Acceptance Criteria
- [ ] Toggle buttons (List / Board) are visible on the project page toolbar
- [ ] Switching navigates to `/projects/[id]/list` or `/projects/[id]/board`
- [ ] Last-used view preference is stored per project in `localStorage`
- [ ] `/projects/[id]` redirects to the stored preferred view (default: list)
- [ ] Active view button is visually highlighted

## Technical Notes
- View preference key: `view-pref-{projectId}` in `localStorage`
- Redirect logic in `app/(app)/projects/[projectId]/page.tsx`
- Toggle component in `AppShell` toolbar or project layout header
- No backend dependency — FE-only preference

## Dependencies
- [[FE-US-022]] (list view)
- [[FE-US-023]] (board view)
