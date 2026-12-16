---
name: leo-learn-brand
description: >-
  Leo Lern brand rules — palette, fonts, RTL/Persian copy, product truth, and
  what must never appear in output. Use before ANY visual, UI, landing-page,
  logo, illustration, slide, video, caption, marketing or Persian-copy decision
  in this repo, and whenever a task mentions برند، لندینگ، طراحی، پالت، لوگو،
  متن فارسی، کپی‌رایتینگ، اینستاگرام، یا ویدیوی معرفی. Also use when another
  skill proposes its own aesthetic, palette or example brand: this one decides
  what Leo Lern actually looks and sounds like.
---

# Leo Lern — brand

**Read `docs/brand.md` in the repo root first.** It is the full source of truth
(name, palette, type, layout, assets, claim rules, routes). This file is the
short version you must not get wrong, plus the rule for conflicts with other
skills.

## Non-negotiables

1. **Name in user-facing text: `Leo Lern`.** `leo-learn` / `Leo-Learn` only in
   code, folders, package names and base paths.
2. **Persian RTL UI.** `<html lang="fa" dir="rtl">`. English appears only as
   practice content, wrapped `dir="ltr"` inside the Persian layout. Persian
   numerals (۱۲۳). Informal «تو» everywhere — never mix تو and شما.
3. **Palette — navy primary, Duolingo-like accents.** `--navy #00256f`
   (primary brand + Primary Actions), `--dark-navy #001a4d`,
   `--navy-bright #0b3a9c`, `--on-primary #ffffff`. Base accents:
   `--blue #1cb0f6` (interactions/info), `--yellow #ffc800` (XP/reward),
   `--orange #ff9600` (energy), `--red #ff4b4b` (error), `--green #58cc02`
   (success only — not brand primary), `--purple #493078` (Max plan).
   Legacy gold tokens now point at yellow: `--gold #ffc800`,
   `--gold-soft #ffd84d`, `--gold-deep #d9a400`, `--on-gold #3d2b00`.
   Dark theme: charcoal `--ink #263238`, surfaces `#2f3e46` / `#37474f` /
   `#1e2a30`, text `#ffffff` / `#c5d0d6` / `#a3b4be`, Max card
   `--violet-deep #2b1b4d`, `--violet-soft #c0a6f0`. Light theme:
   `--ink #f7f7f7`, surface `#ffffff`, text `#263238` / `#52616b` /
   `#61707a`, semantic `--ok #3a8600`, `--danger #d63a3a`,
   `--warn #ad6100`, `--info #097bb5`. App shell tokens live in
   `app/design-system.css` (`--ll-*`), mirroring the same values.
   No new colours outside these tokens, and no raw hex in component CSS.
4. **Fonts:** Dana (headings, 400/500/700/800, `app/fonts/Dana-*.woff2`),
   Vazirmatn (body, 400/500/600/700), loaded via `next/font/local` from
   `app/fonts`. Estedad and IRANYekan are no longer loaded. Never put a font
   URL in raw CSS — it breaks under the `/Leo-Learn/` base path.
5. **Desktop-only.** Landing and app are deliberately not responsive; do not
   design mobile layouts unless the user asks.
6. **Claims match the code.** Source of truth: `docs/app-build-spec.md` §0.
   Never invent numbers, testimonials, ratings or unbuilt features.
7. **Don't touch the logo** (`public/images/leo-logo.png` via
   `components/brand/Logo.tsx`) or the Leo character
   (`public/images/hero/leo-character.png` and its four card layers in
   `public/images/hero/cards/`, split from the same artwork) — no recolour,
   redraw or "improvement" without an explicit request.

## When another skill disagrees

Many installed skills carry their own aesthetic: `minimalist-skill` (warm
monochrome), `brutalist-skill`, `gpt-tasteskill`, `stitch-skill` (its own
"Taste Standard" palette), `taste-skill*`, `impeccable`, `redesign-skill`,
`soft-skill`. Those are valid *styles*, and they are opt-in.

- Working **on Leo Lern** → this brand wins. Take the skill's method (spacing,
  hierarchy, motion, critique loop) and apply it **with** Leo Lern's palette,
  fonts, RTL rules and voice.
- The user explicitly asks for that other style (e.g. "make it brutalist") →
  follow the skill, but still keep the Persian RTL rules, the name, the claim
  rules, and the logo untouched.

The same applies to content skills (`ig-*`, `business-motion-film`,
`product-launch-video`, `motionmaxxing`, …): their templates and formulas are
fine; the subject, voice and facts must be Leo Lern's, and every claim must
survive §9 of `docs/brand.md`.

## Quick product truth (v1)

- One complete scenario: **سفارش در کافه**, level A1, ~11 minutes.
- Audio: **browser TTS, English only**.
- No pronunciation recording, no free chat with Leo — those are v2.
- Progress in `localStorage` per account.
- Sign-up: phone + password + SMS OTP, **no email**.
