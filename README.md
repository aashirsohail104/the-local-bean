# The Local Bean

A dark, editorial marketing site for a local small-batch coffee roastery. Single accent on near-black, restrained custom-eased motion, and a subtle React Three Fiber depth layer.

## Overview

The Local Bean is a production-style landing site for a local roastery brand. It presents the brand story, a small-batch product edit, and location/hours information, and captures visitor interest through two forms: a contact/enquiry form and a newsletter signup.

The contact and newsletter forms are implemented as **Next.js Server Actions** backed by Zod validation, process-local rate limiting, and an email delivery service (Resend). This is an App-Router application and is designed to run on a Node.js-based hosting platform.

## Features

- App-Router pages: home, `/about`, `/visit-us`, `/contact`, `/privacy`, `/terms`
- Editorial dark-mode design system (Tailwind CSS v4 + design tokens on an 8px grid)
- Custom cursor, custom-eased hover states, and `prefers-reduced-motion` fallbacks
- Subtle React Three Fiber hero depth layer with graceful WebGL/reduced-motion gating
- Video-backed hero/story backgrounds with static poster fallbacks
- Contact + newsletter forms via Next.js Server Actions, Zod validation, honeypot protection, and in-memory rate limiting
- Accessible by design: skip link, ARIA semantics, keyboard focus states, `jest-axe` unit coverage + Playwright e2e + axe checks
- 76 unit tests and Playwright e2e coverage

## Tech Stack

- **Framework**: Next.js 16 (App Router) with React 19
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4 with CSS-variable design tokens
- **Motion**: Framer Motion
- **3D**: React Three Fiber / Three.js
- **Validation**: Zod
- **Email**: Resend
- **Testing**: Vitest, Testing Library, jest-axe, Playwright
- **Package manager**: pnpm

## Project Structure

```text
app/               Routes (pages), root layout, global styles, server actions
components/        Reusable UI / feature components
  about/           About page media
  contact/         Contact form
  footer/          Footer + newsletter form
  hero/            Home hero + media gate
  motion/          Custom cursor + motion presets
  showcase/        Product edit / product cards
  story/           Story video
  three/           React Three Fiber scene + WebGL gate
  visit/           Visit page background
lib/               Data, email service, rate limiter, schemas, design tokens
public/            Static assets (product images, videos)
tests/             Unit (Vitest) and e2e (Playwright) suites
```

## Getting Started

Prerequisites: Node.js 20+, pnpm.

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Environment Variables

This project reads environment variables at runtime/server-action time. None are required for local development browsing, and no real secrets are committed.

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | for email delivery | API key for the email provider |
| `CONTACT_INBOX_EMAIL` | for email delivery | Recipient for contact-form messages |
| `FROM_EMAIL` | for email delivery | Verified sender address |
| `FORM_RATE_LIMIT_BACKEND` | production | Must be `memory` (v1 limiter) |
| `FORM_RATE_LIMIT_DEPLOYMENT` | production | Must be `single-process` |
| `WEB_CONCURRENCY` | when the host uses it | Must be `1` |
| `FORM_TRUSTED_IP_HEADER` | optional | Proxy-set dedicated client-IP header (never `x-forwarded-for`/`x-real-ip`) |

Copy `.env.example` and fill in values only in your deployment platform's secret manager — never commit real values.

> **Rate limiting note**: the v1 rate limiter is process-local. Production deployments must explicitly acknowledge this by setting the two `FORM_RATE_LIMIT_*` variables and running exactly one process. Multi-instance/serverless scale-out requires replacing `lib/rate-limit` with a shared limiter.

## Development

```bash
pnpm dev          # start the dev server
pnpm test:watch   # run unit tests in watch mode
pnpm test:e2e     # run Playwright e2e (starts its own dev server)
```

## Production Build

```bash
pnpm build        # Next.js production build
pnpm start        # serve the production build
```

Validation scripts available in this repo:

```bash
pnpm typecheck    # tsc --noEmit
pnpm lint         # ESLint
pnpm test         # Vitest unit suite
pnpm build        # Production build
```

## Deployment

This is an App-Router application using Server Actions, `next/headers`, and a server-side email service. It renders and behaves as intended on a **Node.js runtime host** (for example Vercel). It is not a static export: GitHub Pages serves static files only, so Server-Action features such as form submission and email delivery are not available on a static Pages site.

## Live Demo

Production deployment: **https://the-local-bean.vercel.app**

Source: [github.com/aashirsohail104/the-local-bean](https://github.com/aashirsohail104/the-local-bean)

## License

No license is currently declared for this project.

## Author

Project maintained for The Local Bean.