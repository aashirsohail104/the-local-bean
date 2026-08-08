# Data Model: The Local Bean — Luxury Coffee Brand Landing

**Branch**: `001-local-bean-landing` | **Date**: 2026-08-02
**Source**: spec Key Entities + plan research R2/R3 (email-only persistence in v1).

**Note**: v1 has NO database. These entities describe the shape of data captured at
the boundary (Server Action inputs) and delivered via email. If a persistence layer is
introduced later (v2), these shapes map 1:1 onto tables/collections.

---

## Entity: Product

Represents a coffee in the showcase. Static data (`lib/products.ts`), not fetched.

| Field | Type | Validation | Notes |
|-------|------|------------|-------|
| `slug` | string | `[a-z0-9-]`, unique | Routing/anchor key |
| `name` | string | required, 1–60 chars | Display name |
| `roast` | enum | `'light' \| 'medium' \| 'dark'` | Roast profile |
| `origin` | string | required, 1–120 chars | Origin story line |
| `price` | number | `> 0`, 2 decimals | Display price |
| `image` | string | URL/path | Card preview |

Relationships: none (standalone). Shown in the showcase grid on `/`.

---

## Entity: ContactMessage

Captured by the `/contact` form (Server Action `submitContact`). Delivered via email.

| Field | Type | Validation | Notes |
|-------|------|------------|-------|
| `name` | string | Zod: trim, 1–80 | — |
| `email` | string | Zod: email format | — |
| `message` | string | Zod: trim, 1–2000 | — |
| `honeypot` | string | must be empty | Anti-spam; hidden field |
| `consent` | boolean | must be `true` | Explicit consent to be contacted |

Lifecycle: `draft (client) → submitted → validated → emailed → done | error`.
Errors are returned as a typed action state (field-level + form-level), never thrown.

---

## Entity: NewsletterSubscriber

Captured by the footer subscribe form (Server Action `subscribeNewsletter`).

| Field | Type | Validation | Notes |
|-------|------|------------|-------|
| `email` | string | Zod: email format | — |
| `consent` | boolean | must be `true` | Explicit marketing consent (R1 decision) |
| `honeypot` | string | must be empty | Anti-spam |

Lifecycle: `draft → submitted → validated → emailed (welcome) → done | error`.

Uniqueness: an email is idempotent in v1 (double-submit guarded by rate limit +
request key; a welcome email is not re-sent for repeated identical submissions within
the rate window).

---

## Entity: Subscription/Order

Entry point only at launch (FR-004). **No data captured in v1** — the CTA is a
stubbed link to a future shop/subscription flow. Model deferred to the shop feature.

---

## Rate-limit concern (cross-entity)

Both form actions share a per-IP limiter (see `lib/rate-limit/`) with a honeypot gate.
Applied before any email side effect (research R1). Single-instance in-memory for v1
with a documented Upstash/Vercel KV upgrade path.
