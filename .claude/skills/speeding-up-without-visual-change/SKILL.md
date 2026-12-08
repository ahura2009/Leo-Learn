---
name: speeding-up-without-visual-change
description: >-
  Use when a page, route, or whole site must get faster, lighter, or smaller
  while looking and behaving exactly the same — "speed it up", "reduce page
  weight", "the app feels slow", "less JS/CSS/fonts", "optimize performance",
  with a hard "don't change the design/UI/UX" constraint. Also use before any
  bundler, font, image, code-splitting, caching, or CSS-order change in a
  shipped interface.
---

# Speeding up without changing what people see

## Overview

Speed work on a shipped interface is a **refactor**, not a redesign. The
rendered page — every pixel, in every state, at the same viewport — is a
contract. A change ships only when you can prove the contract still holds
**and** the bytes went down.

**Core principle: the burden of proof is on the change.** "Should be fine"
is a failed verification. No before/after evidence means revert.

**Violating the letter of these rules is violating their spirit.**

## What counts as a UI/UX change

Every item below is out of scope. Do not reason about whether it is "minor".

- Any pixel difference, including antialiasing and subpixel text position.
- A different font actually painted, **even for a moment**: fallback flash,
  FOUT/FOIT, a missing weight silently substituted, a variable axis shift.
- A different **cascade order**: identical rules, different winner, different
  computed style. Bundler chunking and merge changes cause this.
- A different **first paint**: spinner vs content, skeleton vs empty, content
  that appears before or after a network round-trip.
- A different **interaction timing or order**: when a control enables, when a
  step appears, focus order, scroll position, animation start.
- Layout shift that was not there before, even if the final frame matches.

## Allowed vs forbidden

| Allowed — output provably identical | Forbidden without explicit user approval |
|---|---|
| Delete dead code, CSS rules, or assets with **zero** references | Change what is painted first (e.g. optimistic session read, CSR↔SSR swap) |
| Split JS so a route stops loading code it never runs | `preload: false`, `font-display` changes, or any change to first painted text |
| Change chunking/merging **after** verifying per-route CSS order | Remove, shorten, or reorder animations and transitions |
| Lossless image re-encode, or lossy that pixel-diffs to **zero** | Resize, crop, or recompress an image at a visible quality loss |
| Drop a font weight that no rule selects (verified by computed style) | Touch copy, spacing, colour, hierarchy, or above-the-fold content |
| Remove unused dependencies, tree-shake, defer below-the-fold imports | Delete an unreferenced asset that is brand kit (logo, mascot) |
| Compression and cache headers the host actually honours | Disable a visible feature to save bytes |
| Server-side dedupe of repeated fetches | Change a storage key or route (wipes user state) |

Ambiguous? It is forbidden until the user says otherwise. One question is
cheaper than a regression.

## Protocol

1. **Baseline from a clean build.** Never measure against a dev server or a
   `.next` that something else is rewriting. Stop other dev servers first.
2. **Snapshot** both halves: byte table and visual lock. See
   [references/measurement.md](references/measurement.md).
3. **One change at a time.** Config change, then build, then snapshot. Two
   changes in one build cannot be attributed.
4. **Keep or revert.** Keep only if all three hold: bytes dropped by a
   measurable amount, the visual lock is **identical**, and tests + lint pass.
   Otherwise revert the whole change — do not keep "most of it".
5. **Record** the before/after numbers for each kept change in the commit body.

## Red flags — stop and verify

- "This should reduce the bundle" — then measure it.
- "The screenshot looks the same to me" — eyeballing is not a diff.
- "The font preload doesn't really change anything" — it changes first paint.
- "I'll check CSS order after" — cascade order is the failure mode, check first.
- "It's only a 3 KB gain, but it's correct" — a change with no measurable
  gain is pure risk; drop it.
- "The user will like this improvement" — they asked for identical.
- "Tests pass, so nothing changed" — tests do not render pixels.

## Leo Lern specifics

Read the `leo-learn-project` and `leo-learn-brand` skills first. Non-negotiable
here: desktop-only (measure at 1440×1000, never add breakpoints), the logo and
Leo character files are brand kit, the palette lives only in
`app/globals.css` and `app/app.css`, and static export means images are served
unoptimized — source bytes are what ships.
