---
tags: [backend]
id: BE-US-004
title: Email Verification API
status: Draft
priority: P1
prd_ref: AUTH-4
epic: Authentication
story_points: TBD
sprint: TBD
---

## User Story
As the **system**, I want to **verify user email addresses via a signed token link**,  
so that **accounts are confirmed and email notification deliverability is reliable**.

## Acceptance Criteria
- [ ] Verification token generated on signup and stored in DB with expiry (24-hour TTL)
- [ ] `POST /api/v1/auth/verify-email` accepts `token`; sets `user.email_verified = True`; returns HTTP 200
- [ ] Expired or invalid token returns HTTP 400 with descriptive error
- [ ] Already-verified accounts return HTTP 200 (idempotent)
- [ ] New verification email can be requested (no separate endpoint needed; covered by resend logic in users service)

## Technical Notes
- `features/users/service.py` → `verify_email()`, `resend_verification_email()`
- Token stored in `email_verification_tokens` table with `token_hash`, `user_id`, `expires_at`
- Relates to **FE-US-004**

## Dependencies
- [[BE-US-001]] (token generated during signup)
