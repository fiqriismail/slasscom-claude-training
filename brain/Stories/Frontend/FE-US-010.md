---
tags: [frontend]
id: FE-US-010
title: Create Project Form
status: Draft
priority: P0
prd_ref: PROJ-1
epic: Projects
story_points: TBD
sprint: TBD
---

## User Story
As a **workspace member**, I want to **create a project with a name, description, colour, and icon**,  
so that **I can organise related work into a named container**.

## Acceptance Criteria
- [ ] "New Project" button on the `/projects` page opens a creation dialog
- [ ] Form includes: name (required), description (optional), colour picker, icon/emoji selector
- [ ] Empty name field shows an inline validation error on submit
- [ ] On success, dialog closes and new project appears in the list
- [ ] If the Free tier project limit is reached, the form shows an upgrade prompt instead of creating
- [ ] Loading state shown on submit button while request is in flight

## Technical Notes
- Component: `features/projects/components/ProjectForm.tsx` inside a `Dialog`
- `useCreateProject()` mutation hook
- 402 response triggers `TierLimitBanner` (see FE-US-029)
- Relates to **BE-US-010**

## Dependencies
- [[BE-US-010]] must be implemented
- [[FE-US-029]] (tier limit banner for 402 handling)
