# Measurement — bytes and pixels

Two independent snapshots. Bytes prove the gain; pixels prove nothing moved.
A change is only verified when **both** hold.

## 0. Prepare a clean build

```bash
# stop any running dev server first: it rewrites .next while you measure
NEXT_PUBLIC_BASE_PATH=/Leo-Learn npm run build     # static export (GitHub Pages)
```

The static export is what actually ships, so `out/` is the measurement target.
For server mode, measure `.next/server/app/*.html` instead — the script
resolves both.

## 1. Byte table

```bash
node .claude/skills/speeding-up-without-visual-change/scripts/first-load.mjs \
  --root out --snapshot baseline

# after a change, same command with a new name, then:
node .claude/skills/speeding-up-without-visual-change/scripts/first-load.mjs \
  --compare baseline after-change
```

Prints, per route: first-load JS (raw + gzip), first-load CSS, and the
framework/app split. Snapshots land in `work/speed/<name>.json`.

What to read in the output:

- **Totals per route**, not the site total. A route that got lighter is the
  only thing a user feels.
- **App-specific JS** vs framework JS. Framework bytes rarely move; judge the
  change by the app slice.
- **CSS per route.** One route loading another route's stylesheet is the
  usual culprit in this repo.
- **gzip, not raw**, when comparing to what a browser downloads.

## 2. Visual lock

```bash
# serve the built output, or run the app, then:
node .claude/skills/speeding-up-without-visual-change/scripts/visual-lock.mjs \
  --base http://localhost:3000 --snapshot baseline

# after the change:
node .claude/skills/speeding-up-without-visual-change/scripts/visual-lock.mjs \
  --base http://localhost:3000 --snapshot after-change \
  --compare baseline

# re-check two existing snapshots without capturing again (fast, and how the
# lock itself is tested):
node .claude/skills/speeding-up-without-visual-change/scripts/visual-lock.mjs \
  --compare baseline --to after-change
```

Exit code is `0` only when every route is identical; `1` means something
moved. Use it as a gate.

For each route it stores:

- `png/<route>.png` — full-page screenshot at 1440×1000, DPR 1, after a
  scroll pass so reveal-on-scroll content has settled.
- `digest.json` — per element: tag, classes, box (rounded to 1px), colour,
  background, font family/size/weight/line-height, direction, border, radius,
  transform, opacity. This is the part that catches a **cascade-order** change
  that a static screenshot at one scroll position could miss.

`--compare` reports a pixel count and the first differing elements. Any nonzero
pixel count or any digest difference fails the change.

### Routes that need a session

The app shell paints a status screen until the session resolves, so gated
routes are compared in their unauthenticated state by default. That still
proves the change did not alter the shell, the fonts, or the cascade. If the
change touches an authenticated view, capture that state too — the repo has a
demo mode (`app/demo/`, `lib/auth/demo.ts`) for exactly this; do not invent a
fake session.

### Determinism

Same machine, same browser channel (`msedge`), same viewport. The script waits
for the page to settle — every finite animation and transition finished, two
consecutive style samples identical — and pins infinite animations to `t=0`
so both snapshots render the same frame. That pinning lives only in the
measurement; it never touches the page a user sees.

Re-run a snapshot twice before trusting a diff. If two runs of the
*unchanged* build differ, the page has nondeterministic content (a date, a
random pick, a canvas) and the diff must be narrowed to a stable subset before
it can gate anything.

### Passing routes on Windows

`--routes "/,/App/"` works in PowerShell. Under Git Bash, a bare `/` argument
is rewritten into a Windows path; use `MSYS_NO_PATHCONV=1` or put the routes
in a file and pass `--routes path/to/routes.txt`. The script drops anything
that does not start with `/` and says so, rather than navigating somewhere
wrong.

## 3. Behaviour and tests

```bash
npm test
npm run lint
```

Both must pass unchanged. A speed change that edits a test is a red flag: the
test was protecting behaviour you just changed.

## 4. What the numbers do not cover

- Perceived speed on a slow connection: throttle in DevTools and compare, but
  only after the byte table and lock agree.
- Server response time in Liara mode: measure separately with the auth service
  running; static export has no server.
- Field data: only the live site gives it. Compare the Pages deploy run after
  pushing, not localhost.
