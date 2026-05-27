---
tags: [frontend]
id: FE-US-011
title: Project List Page
status: Draft
priority: P0
prd_ref: PROJ-2
epic: Projects
story_points: TBD
sprint: TBD
---

## User Story
As a **workspace member**, I want to **see all active projects in my workspace on a single page**,  
so that **I can navigate to any project quickly**.

## Acceptance Criteria
- [ ] `/projects` page lists all non-archived projects as cards
- [ ] Each card shows: project colour/icon, name, description excerpt
- [ ] Empty state is shown with a "Create your first project" CTA when no projects exist
- [ ] Clicking a project card navigates to the project's preferred view
- [ ] Page renders with data on first load (no loading flash) via RSC

## Technical Notes
- `app/(app)/projects/page.tsx` — React Server Component
- `serverFetch` calls `GET /api/v1/workspaces/{id}/projects` at request time
- Renders `features/projects/components/ProjectList.tsx` and `ProjectCard.tsx`
- Relates to **BE-US-011**

## Dependencies
- [[BE-US-011]] must be implemented
