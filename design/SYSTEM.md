# Design system: "Finished."

**Direction.** Apple "Pro" product page: black, cinematic heroes with a soft red glow and a faint grid; white headline type fading to grey, with one phrase in a red-to-amber gradient; a dark glass global nav and a sticky local nav (page name + Book button) on the two service pages. Then the page turns to white for detail and stays quiet.

The product is a sound, so the page stays quiet. Big statements, short lines, white space, then audio. Every band makes one claim, shows its evidence, and ends with one action. The voice is first person and singular, and every number is read from the live site.

**Persuasion without hype.** People buy because the risk feels low and the result feels close:
1. Promise the outcome: "Your song, finished."
2. Let them hear it straight away: the demos are the second band on Home and on Mixing & mastering.
3. Remove risk: the free 30-second sample appears in the nav and on every page, with fixed prices beside each action.
4. Name the person: "I listen to every song." "You work with me."
5. Repeat one clear next step in the same red pill everywhere.

All tokens live in `assets/css/site.css` under `:root`.

## Color: neutrals + one accent
| Token | Value | Use | Contrast |
|---|---|---|---|
| `--ink` | #1d1d1f | Text | 16.8:1 on white |
| `--ink-2` | #6e6e73 | Secondary text | 5.07:1 on white |
| `--paper` / `--paper-2` | #fff / #f5f5f7 | Section grounds, alternating | |
| `--night` / `--night-2` | #000 / #161617 | Listening bands, the sample offer | |
| `--accent` | #d70f3d | Actions and links on light grounds | 5.22:1 on white |
| `--accent-night` | #ff2d55 | Links and accents on dark grounds (the existing Maxcren red) | 5.76:1 on black |
| Gradient | #ff2d55 → #ff9f5a | Display type on black only (one phrase per hero), featured plan border | 5.76:1+ on black |

The accent marks things you can do, plus small eyebrows. The gradient is the only decorative use: one phrase per dark hero, the hero glow and the featured plan border.

## Type: Inter variable (already self-hosted on maxcren.com), fluid from 320px to 1440px
| Token | Size | Weight / tracking |
|---|---|---|
| `--t-display` | 48 → 104px | 600 / -0.04em, one per page |
| `--t-h1` | 40 → 80px | 600 / -0.035em |
| `--t-h2` | 32 → 56px | 600 / -0.03em, one per band |
| `--t-h3` | 22 → 28px | 600 |
| `--t-lead` | 19 → 24px | 500, secondary color |
| `--t-body` | 17px | 400, line height 1.47 |
| `--t-small` | 14px | Notes and fine print |

`font-display: optional` and a preloaded 48 KB font file mean the text never reflows after the first paint.

## Space
4-pt scale `--s-1`…`--s-10` (4 → 128px). Section padding `--section` is fluid from 72 to 160px. Content column is 980px; wide grids are 1260px. Root font size steps up at 2200px and 3200px, so 4K screens keep proportions instead of showing a postage stamp.

## Motion
One easing curve, `cubic-bezier(.28,.11,.32,1)`, at 600ms (reveal) or 200ms (controls). Reveal animates only opacity and transform, so layout shift stays at 0. The hero waveform "settles" once. Everything is off under `prefers-reduced-motion`.

## Components (used only by the six pages)
Nav (sticky, blurred, mobile sheet) · Hero · Buttons (primary pill, secondary outline, link with chevron) · Tile · Plan card (featured = gradient border + soft red shadow) · Facts strip · Steps (numbered 01–04) · Promises (two-column statements) · Demo player (the real waveform of each track, drawn from the audio, fills in red as it plays; click to seek; native `<audio>` without JS) · Local nav · Glow hero · Comparison table (scrolls inside its own box on mobile) · FAQ accordion (`<details>`) · Filter chips and search · Night band · Mount (a marked slot where the existing live form goes) · Footer.
