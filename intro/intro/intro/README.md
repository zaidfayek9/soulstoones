# Soulstoones — the calm wrap intro

Built from `Soulstoones_calm-intro-prototype.html` (the reference the brief names), then improved
along section 3 of the brief and nothing else. Same shell, same sequence, same timings, same
session rule as the prototype.

```
intro/index.html      the intro, plus a demo page for it
intro/intro.css       palette, type, cord draw, reduced motion
intro/intro.js        builds the cord paths, knots, dismissal, focus
assets/fonts/         Cormorant Garamond 400 + 400 italic (woff2, from the repo's own copy)
```

Nothing is published and nothing is merged. `main` is untouched.

## What changed from the prototype

| # | Brief §3 | What was done |
|---|----------|---------------|
| 1 | Stone rawer: clearer facets, asymmetric edges, a simple shadow | The smooth radial-gradient egg is replaced by a 15-point irregular silhouette with 8 tonal facets cut by one ridge point, a 5-facet ridge set, and a soft shadow ellipse under it. Still drawn, not realistic: no gradients on the stone face, no texture, no photo. Colours come from the brief's palette only (bark `#6a4a33` base, ink `#2b2018` facets, light `#fbf7f0` highlight). The prototype's `#c79a62 / #8d6a45 / #5b4230` were not in the palette and are gone. |
| 2 | A macramé thread, not a smooth line | Every front cord carries a second copy on top: a thin `stroke-dasharray:1.5 3.6` twist line in bark at 30%. It is revealed by a mask that runs the *same* draw animation, so the twist appears exactly where the cord has already been drawn, never ahead of the tip. |
| 3 | A bigger stone on mobile | Below 640px the art height goes from `min(50vh,500px)` to `min(54vh,520px)`. Measured stone width as a share of the viewport: 43.1% at 390px, 24.0% at 768px, 11.5% at 1440px. |
| 4 | If a real photo of the piece arrives, the cord goes over it | No clean photo exists yet, so the swap is prepared, not done: `intro/index.html` carries the exact `<image>` line in a comment beside the stone group, and the cord layers stay untouched. |

Two further fixes, both inside the brief's own rules:

- The two horizontal turns of the net now have **back halves behind the stone** as well, so they
  wrap instead of lying flat on the face (brief §2.3 asks for exactly that split).
- The prototype's `stroke-dasharray:1;stroke-dashoffset:1` left a round-cap dot at every cord
  start before its turn came. Now `1 2` / `1.0005`, so nothing is drawn before its time.

## Grafting it onto the site

`intro/` is a demo page so the intro can be judged on its own. To put it in front of the real
shop page, take the `<div id="intro">…</div>` block and the three `<link>`/`<script>` lines from
`intro/index.html`, and paste them into the shop's `index.html` (paths to `assets/fonts/`
resolve from the site root, so keep the intro markup on the root page). The overlay is
`position:fixed; inset:0; z-index:10`, so it covers whatever is underneath.

The current repo `index.html` is a different, older build (a single 384KB file with its own
inline intro) and it does not match what is live on `soulstoones.pages.dev`. The intro was not
pasted into it: that file is not the site that is being served, and editing it would have meant
shipping a change nobody can see.

## Session rule

Shown once per session (`sessionStorage["ss-intro"]`), `?replay` brings it back, Esc and Skip
close it, nothing closes it on its own. The Enter button is `disabled` until it appears at 5.1s,
so it can't take keyboard focus while it is still invisible; at 5.2s it is enabled and focused.

## Acceptance (brief §4), measured in Chrome 159, headless, at 390×844, 768×1024, 1440×900

| Criterion | Measured | Pass |
|---|---|---|
| Console errors | 0 at all three sizes | pass |
| Failed requests | 0 (5 requests, all to the same origin) | pass |
| Horizontal overflow | 0px at 390 / 768 / 1440 (`scrollWidth − innerWidth`) | pass |
| Animated properties | `opacity`, `transform`, `strokeDashoffset` only; transitions: `opacity` only | pass |
| Enter / Skip target | 140×48 / 69.7×44 px | pass |
| Text contrast | tagline 6.79:1, wordmark 13.56:1, Enter 13.56:1, Skip 6.79:1 (worst case against the lightest background) | pass |
| `prefers-reduced-motion` | 0 running animations, final figure drawn (`stroke-dashoffset` 0, opacity 1) | pass |
| Keyboard focus | visible, copper `2px` ring; Tab at 0.6s → Skip; at 5.8s → Enter | pass |
| Total weight (HTML+CSS+JS+2 fonts) | 73,346 bytes = 71.6 KB | pass |
| Cord completes, desktop and mobile | 11 rope paths, max `stroke-dashoffset` 0.00 at all three sizes; no `vector-effect` anywhere | pass |
| No web font dependency | only local files requested; both Cormorant faces report `loaded` | pass |

Verification loop: 2 rounds. Round 1 found the round-cap dots at cord starts and the invisible
Enter button taking Tab focus; both fixed above, round 2 passed everything.

## Not tested

- Real iOS Safari and Android Chrome: not available here. Everything was measured in Chrome 159
  headless on Linux; Safari's `mask` + `stroke-dashoffset` behaviour is the part most likely to
  differ, and it was not seen on a device.
- Firefox: not installed here.
- The site underneath: this branch does not change the shop page, so nothing about the real page
  behind the intro was tested.
- A real photo swap: no photo exists, so the `<image>` path is documented but unexercised.
