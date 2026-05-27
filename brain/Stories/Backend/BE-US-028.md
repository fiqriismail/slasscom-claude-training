---
tags: [backend]
id: BE-US-028
title: Upgrade and Payment Checkout API
status: Draft
priority: P0
prd_ref: BILL-2
epic: Billing
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **initiate a payment checkout session and handle subscription webhooks**,  
so that **workspaces can upgrade to paid tiers and have their plan updated on successful payment**.

## Acceptance Criteria
- [ ] `POST /api/v1/billing/upgrade` (admin only) accepts `target_plan` (`starter` or `pro`)
- [ ] Calls `PaymentProvider.create_checkout_session()`; returns `{ checkout_url: str }` (HTTP 200)
- [ ] `POST /api/v1/billing/webhook` receives payment provider events; verifies webhook signature before processing
- [ ] On `subscription.activated` or `subscription.updated` event: updates `workspace.plan` accordingly
- [ ] On `subscription.cancelled` event: downgrades `workspace.plan` to `free`
- [ ] Invalid webhook signature returns HTTP 400

## Technical Notes
- `features/billing/service.py` → `initiate_upgrade()`, `handle_webhook()`
- `PaymentProvider` protocol with placeholder concrete class; configurable via `settings.payment_provider`
- Webhook signature verified using `settings.payment_webhook_secret`
- Relates to **FE-US-028**

## Dependencies
- [[BE-US-008]] (admin enforcement)
- [[BE-US-027]] (workspace.plan field)
