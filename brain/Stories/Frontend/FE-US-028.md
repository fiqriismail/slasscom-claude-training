---
tags: [frontend]
id: FE-US-028
title: Upgrade Flow (Plan Selection and Checkout)
status: Draft
priority: P0
prd_ref: BILL-2
epic: Billing
story_points: TBD
sprint: TBD
---

## User Story
As a **workspace admin**, I want to **select a paid plan and be redirected to a checkout page**,  
so that **I can upgrade my workspace and unlock higher usage limits**.

## Acceptance Criteria
- [ ] `/billing` page shows current plan and comparison cards for Free, Starter, and Pro
- [ ] "Upgrade" button on Starter and Pro `PlanCard` components
- [ ] Clicking Upgrade calls the backend and redirects to the payment provider checkout URL
- [ ] Loading state shown while checkout session is being created
- [ ] On returning from a successful checkout, the page reflects the new plan
- [ ] Only visible to workspace admins (hidden or read-only for Members)

## Technical Notes
- Components: `features/billing/components/PlanCard.tsx`, `UpgradeModal.tsx`
- POST `/api/v1/billing/upgrade` returns `{ checkout_url }`; frontend does `window.location.href = checkout_url`
- `useUpgrade()` mutation hook
- Relates to **BE-US-028**

## Dependencies
- [[BE-US-028]] must be implemented
- [[FE-US-008]] (admin gate)
