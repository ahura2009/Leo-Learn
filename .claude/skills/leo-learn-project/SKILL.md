---
name: leo-learn-project
description: >-
  How this repository works — Leo Lern's stack, file map, commands, deploy
  modes (GitHub Pages static export and Liara), and the conventions that are
  easy to break. Use before touching app code, routes, assets, auth, storage,
  tests or deployment in this repo, and when a task says "the app", "the
  landing", "/App", or asks where something lives.
---

# Leo Lern — project guide

Brand, palette and copy rules live in `docs/brand.md`. This file is about the
code.

## Stack

- **Next.js 16** (App Router), React, TypeScript, **CSS Modules** — no Tailwind,
  no CSS-in-JS.
- Fonts via `next/font/local` from `app/fonts`.
- Auth is a **separate Node service** in `server/auth/` (`node:sqlite`,
  scrypt hashing, hashed OTPs, HttpOnly cookie sessions, rate limiting).
- No database for app data: content is JSON in the repo, progress is
  `localStorage`.

## Commands

```bash
npm run dev          # Next dev
npm run build        # production build
npm run lint         # eslint
npm test             # node --test on app/App/lib/**/*.test.ts
npm run auth:server  # auth API on its own port (needs .env.local)
npm run test:server  # node --test on server/auth/**/*.test.mjs
```

## File map

```
app/                     landing page (page.tsx, layout.tsx, globals.css)
  components/sections/   Hero, Method, Scenarios, Why, Companion, Path, Faq
  components/layout/     Header, Footer
  components/brand/      Logo
  components/ui/         Reveal and other primitives
app/App/                 the product (routes: sign-in, sign-up, verify,
                         forgot-password, reset-password, onboarding, practice,
                         progress, review, profile, settings, subscription,
                         achievements, grammar, scenario, tools)
  lib/                   pure logic + tests (dashboard, progress, review, srs,
                         leo, tools, storage, tts, auth/*)
  data/scenarios/        scenario content as JSON
  components/            app UI
app/v1/[...path]/        Route Handler that proxies /v1 to the auth service
                         (server mode only; keeps the session cookie same-origin)
components/              shared landing components
lib/asset-path.ts        assetPath() — prepends the base path
server/auth/             auth service (index.mjs, service.mjs, db.mjs, sms.mjs)
docs/                    app-build-spec.md, brand.md, landing-tasks.md, auth.md,
                         liara-deploy.md, domain-to-liara.txt
```

Path alias: `@/*` → repo root.

## Conventions that are easy to break

1. **Base path.** On GitHub Pages the site is served under `/Leo-Learn/`
   (`NEXT_PUBLIC_BASE_PATH`). Every `public/` asset must go through
   `assetPath()`; internal links must use `next/link`. A raw `src="/images/…"`
   or a font URL in CSS 404s there.
2. **Two deploy modes.** With `NEXT_PUBLIC_BASE_PATH` set, `next.config.ts`
   switches to `output: "export"`, `trailingSlash: true`,
   `images.unoptimized`. Static export means **no server redirects** — navigate
   with `router.push`/`router.replace` on the client.
3. **Dynamic routes need `generateStaticParams()`.** `app/App/scenario/[slug]`
   must list every scenario, or the export fails.
4. **Content is data, not code.** Scenario content lives in
   `app/App/data/scenarios/`; logic reads it. Don't hardcode lesson text in
   components.
5. **Progress storage key** is `leo-learn:progress:<userId>`. Keep it stable —
   changing it wipes users' progress.
6. **Auth flow:** phone + password + SMS OTP, no email. App routes first read
   `GET /auth/session`; no session → `/App/sign-in`; not onboarded →
   `/App/onboarding`.
7. **RTL.** `<html lang="fa" dir="rtl">`. English practice content is wrapped
   `dir="ltr"`. Layout is desktop-only by decision — don't add responsive
   breakpoints unless asked.
8. **Design tokens** are defined once in `app/globals.css` (landing) and
   `app/app.css` (app shell). Don't introduce colours outside them.

## Testing

`npm test` runs `node --test --experimental-strip-types` over
`app/App/lib/**/*.test.ts` — pure functions only, no DOM. Auth has its own
suite (`npm run test:server`). When you change a pure helper in
`app/App/lib/`, run the matching test; when you add logic, add a test beside it.

## Deploy

- **GitHub Pages:** `npm run build` with `NEXT_PUBLIC_BASE_PATH=/Leo-Learn`,
  publish `out/`.
- **Liara:** Next platform, port 3000, Node 24 (`liara.json`); the auth
  service deploys separately (`server/auth/liara.json`). Domain guide:
  `docs/domain-to-liara.txt`, `docs/liara-deploy.md`.

Read `docs/app-build-spec.md` before changing product behaviour — §0 is the
locked-decisions table and wins over assumptions.
