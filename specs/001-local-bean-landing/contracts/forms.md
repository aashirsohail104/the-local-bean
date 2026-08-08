# Contracts: The Local Bean — Server Action Boundaries

**Branch**: `001-local-bean-landing` | **Date**: 2026-08-02

These contracts describe the two Server Action boundaries (research R1/R2). Next.js
Server Actions accept POST only, have automatic Origin/Host CSRF defense, and run on
the server — secrets stay server-side. Each action is treated as a public endpoint:
Zod validation, honeypot, rate limit, and safe error output are mandatory.

Shared action-state shape (used by `useActionState` on the client):

```ts
type FormState = {
  ok: boolean;
  message: string | null;        // form-level message (success or generic error)
  errors?: {                     // field-level errors (from Zod flatten)
    name?: string[];
    email?: string[];
    message?: string[];
    consent?: string[];
    _form?: string[];
  };
};
```

## Action: submitContact

Used by the `/contact` form (FR-008). Input fields bound by `name` attribute.

**Request fields**

| Field | Type | Rules |
|-------|------|-------|
| `name` | string | required, trim, 1–80 |
| `email` | string | required, valid email |
| `message` | string | required, trim, 1–2000 |
| `consent` | string (`"true"`) | required |
| `website` (honeypot) | string | must be empty |

**Behavior**

1. Reject if honeypot filled (silent success to the client).
2. Zod `safeParse` → on failure return `{ ok: false, errors: { field: [...] } }`.
3. Per-IP rate limit → on exceed return generic form-level error (no retry hint).
4. Send `ContactMessage` via Resend to the configured inbox.
5. Return `{ ok: true, message: "Message sent." }`.

**Success (200-equivalent state)**: `{ ok: true, message: string }`
**Validation failure**: `{ ok: false, errors: { <field>: string[] } }`
**Server/infrastructure failure**: `{ ok: false, errors: { _form: [...] } }` — safe
generic message, details logged server-side (no internal leakage).

## Action: subscribeNewsletter

Used by the footer newsletter capture (FR-005). Input fields bound by `name`.

**Request fields**

| Field | Type | Rules |
|-------|------|-------|
| `email` | string | required, valid email |
| `consent` | string (`"true"`) | required (marketing consent) |
| `website` (honeypot) | string | must be empty |

**Behavior**

1. Reject if honeypot filled (silent success to the client).
2. Zod `safeParse` → field-level errors on failure.
3. Per-IP rate limit → generic form-level error on exceed.
4. Send welcome email via Resend.
5. Return `{ ok: true, message: "You're on the list." }`.

**Responses**: same success/error shape as `submitContact`.

## Non-goals (v1)

- No REST route handlers are required (no external consumers, no webhooks, no GET
  caching). Route Handlers deferred unless an external consumer appears.
- No authentication/authorization (public marketing forms; no user accounts).
- No persistence (email-only, research R3).

## Notes

- Zod schemas live in `lib/schemas/` and are the single source of truth reused by
  both actions; clients use the same package for optional mirror validation.
- IP identity fails closed to the shared `unknown` bucket. Forwarding headers are
  ignored unless `FORM_TRUSTED_IP_HEADER` names a dedicated header that the trusted
  ingress proxy overwrites; `x-forwarded-for` and `x-real-ip` are prohibited.
- The v1 limiter is process-local. A single-process production deployment must set
  `FORM_RATE_LIMIT_BACKEND=memory` and
  `FORM_RATE_LIMIT_DEPLOYMENT=single-process` explicitly, plus
  `WEB_CONCURRENCY=1` when the host uses that variable. Multi-instance/serverless
  scale-out production is unsupported; replace the limiter with an atomic shared
  implementation before changing that topology. The external service is not part
  of v1.
- Honeypot submissions intentionally return the normal success state before
  validation/rate limiting and perform no email delivery, avoiding a bot oracle
  without letting those submissions consume the legitimate-user rate budget.
- Add `requestId` idempotency + unique-constraint enforcement if/when persistence
  lands (v2), per the double-submit guidance.
