---
tags: [backend]
id: BE-US-030
title: Billing Self-Service API
status: Draft
priority: P1
prd_ref: BILL-4
epic: Billing
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **expose billing self-service endpoints for plan info, invoices, and cancellation**,  
so that **workspace admins can manage their subscription without contacting support**.

## Acceptance Criteria
- [ ] `GET /api/v1/billing/plan` (admin only) returns: `{ current_plan, limits, next_billing_date, status }`
- [ ] `GET /api/v1/billing/invoices` (admin only) returns list of invoices from payment provider: `{ id, date, amount, currency, download_url }`
- [ ] Invoice list returns empty array (not error) if workspace is on Free plan
- [ ] Cancellation handled via `POST /api/v1/billing/upgrade` with `target_plan: free` or a dedicated cancel endpoint; downgrades `workspace.plan` to `free`
- [ ] All billing endpoints return HTTP 403 for non-admin users

## Technical Notes
- `features/billing/service.py` → `get_plan()`, `list_invoices()`, `cancel_subscription()`
- `PaymentProvider.list_invoices()`, `PaymentProvider.cancel_subscription()` — placeholder implementations for v1.0
- `next_billing_date` retrieved from payment provider or stored locally
- Relates to **FE-US-030**

## Dependencies
- [[BE-US-028]] (payment provider integration)
- [[BE-US-008]] (admin enforcement)
