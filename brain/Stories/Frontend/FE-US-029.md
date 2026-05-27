---
tags: [frontend]
id: FE-US-029
title: Tier Limit Banner and Upgrade Prompt
status: Draft
priority: P0
prd_ref: BILL-3
epic: Billing
story_points: TBD
sprint: TBD
---

## User Story
As a **workspace member**, I want to **see a clear explanation and upgrade prompt when a tier limit is reached**,  
so that **I understand why I cannot create more projects or tasks and what to do next**.

## Acceptance Criteria
- [ ] When a create project or create task call returns HTTP 402, a `TierLimitBanner` is displayed
- [ ] Banner message: "You've reached the [X] limit on your [Free/Starter] plan"
- [ ] Admin users see an "Upgrade Plan" CTA button linking to `/billing`
- [ ] Member users see a "Contact your admin to upgrade" message instead
- [ ] Banner is dismissible
- [ ] Error does not crash the form — form stays visible but creation is blocked

## Technical Notes
- Component: `features/billing/components/TierLimitBanner.tsx`
- Triggered via `onError` in `useCreateProject()` and `useCreateTask()` mutations when `error.status === 402`
- Role-aware CTA via `useSession().role`
- Relates to **BE-US-029**

## Dependencies
- [[BE-US-029]] must return 402 with plan/limit detail
- [[FE-US-028]] (links to upgrade flow for admins)
- [[FE-US-008]] (role check for CTA variant)
