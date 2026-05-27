---
tags: [frontend]
id: FE-US-030
title: Billing Self-Service Page
status: Draft
priority: P1
prd_ref: BILL-4
epic: Billing
story_points: TBD
sprint: TBD
---

## User Story
As a **workspace admin**, I want to **view invoices, change my plan, and cancel my subscription from a billing page**,  
so that **I have full self-service control over billing without contacting support**.

## Acceptance Criteria
- [ ] `/billing` page shows: current plan name, billing cycle, next billing date, and usage summary
- [ ] Invoice list shows date, amount, and a download/view link for each invoice
- [ ] "Change Plan" option allows upgrading or downgrading
- [ ] "Cancel Subscription" button opens a confirmation dialog
- [ ] After cancellation, workspace downgrades to Free tier and a confirmation toast is shown
- [ ] Page only accessible to workspace admins

## Technical Notes
- Components: `features/billing/components/InvoiceList.tsx`, `PlanCard.tsx`
- GET `/api/v1/billing/plan` for current plan; GET `/api/v1/billing/invoices` for invoice list
- `usePlan()` and invoice query hooks
- Relates to **BE-US-030**

## Dependencies
- [[BE-US-030]] must be implemented
- [[FE-US-028]] (upgrade flow reused for plan change)
- [[FE-US-008]] (admin gate)
