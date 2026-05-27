---
tags: [frontend]
id: FE-US-006
title: Workspace Creation on Sign Up
status: Draft
priority: P0
prd_ref: TEAM-1
epic: Workspace
story_points: TBD
sprint: TBD
---

## User Story
As a **new user signing up**, I want to **name my workspace during registration**,  
so that **my team space is set up and ready the moment I first log in**.

## Acceptance Criteria
- [ ] Signup form includes a "Workspace name" field
- [ ] Workspace name is required; empty submission shows an inline error
- [ ] Workspace is created automatically as part of the signup submission (single action)
- [ ] After signup, user lands in their workspace dashboard at `/dashboard`
- [ ] User is set as Admin of the newly created workspace

## Technical Notes
- Workspace name field added to `SignupForm` (FE-US-001)
- Passed to `signupAction` alongside user credentials
- Relates to **BE-US-006**

## Dependencies
- [[FE-US-001]] (Signup form is the host)
- [[BE-US-006]] must be implemented
