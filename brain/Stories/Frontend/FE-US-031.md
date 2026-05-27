---
tags: [frontend]
id: FE-US-031
title: Accept Workspace Invitation Page
status: Draft
priority: P0
prd_ref: TEAM-2
epic: Workspace
story_points: TBD
sprint: TBD
---

## User Story
As an **invited user**, I want to **land on a page that shows me the invitation details and lets me accept with one click**,  
so that **I can join my team's workspace immediately from the email link**.

## Acceptance Criteria
- [ ] Navigating to `/invite/[token]` renders an invitation acceptance page
- [ ] Page displays: workspace name, avatar/icon, and the name of the admin who sent the invite
- [ ] Unauthenticated visitors see "Sign Up" and "Log In" options; after auth they are returned to `/invite/[token]`
- [ ] Authenticated users see an "Accept Invitation" button
- [ ] Clicking Accept calls the API, then redirects to `/dashboard` with a success toast: "Welcome to [Workspace Name]!"
- [ ] Expired token shows an error state with a message: "This invitation has expired" and a prompt to contact the admin
- [ ] Already-used token shows: "This invitation has already been accepted"
- [ ] Invalid/unknown token shows a generic "Invalid invitation link" error
- [ ] Loading state shown while the acceptance request is in flight

## Technical Notes
- Route: `app/(auth)/invite/[token]/page.tsx` — sits outside `(app)` layout so unauthenticated users can view it
- RSC reads invitation metadata via `GET /api/v1/invitations/{token}` at render time for display
- `acceptInvitationAction` (Next.js Server Action) calls `POST /api/v1/invitations/{token}/accept`
- Unauthenticated redirect target: `/login?next=/invite/{token}` and `/signup?next=/invite/{token}`
- Component: `features/workspace/components/InviteAcceptPage.tsx`
- Relates to **BE-US-031**, **FE-US-007**

## Dependencies
- [[BE-US-031]] (Accept Invitation API — provides token validation and member creation)
- [[FE-US-002]] (session required to accept; unauthenticated users redirected to login with return URL)
- [[FE-US-007]] (invitation was initiated from this flow; links back to workspace member list)
