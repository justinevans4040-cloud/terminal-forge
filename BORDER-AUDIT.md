# Border / stroke audit (flagship pass)

Pre-change grep targets removed or neutralized inside `.flagship-shell` via `flagship-borderless-final.css` and component fixes.

| Source | Pattern | Mitigation |
|--------|---------|------------|
| `src/index.css` | `.hub-top`, `.card`, `.choice`, `.btn`, `.meta-pills span`, inputs — `border: 1px solid var(--line)` | Final reset + filled surfaces |
| `src/styles/mission-ui.css` | `.progress-ring__track` stroke, `--empty` dasharray, connector dashed borders, lesson stamps | Solid rings in `ProgressRing.jsx` + CSS override |
| `src/styles/forged-hud.css` | `.reg-marks.pointer-glow::after` green border frame | Disabled under `.flagship-shell` |
| `src/styles/forged-borderless.css` | `inset 0 1px` hairlines on plates/buttons | Replaced with depth-only drop shadow in final layer |
| `src/components/ProgressRing.jsx` | `strokeDasharray` on empty track (dashed circles) | Removed — solid track always |
| Lesson / hub legacy | `.card h4` green uppercase, `.choice.picked` border-color | `LessonBriefingPanel`, `flagship-choice` fill states |

No user-facing stroke may remain on pills, cards, tabs, inputs, or answer chips within the flagship shell.

## Raw grep inventory (`src/`, pre-neutralization)

| File | Matches (border/outline/dash/stroke-dash) |
|------|-------------------------------------------|
| `src/index.css` | 62 |
| `src/styles/forged-borderless.css` | 11 |
| `src/styles/mission-ui.css` | 8 |
| `src/styles/flagship-polish.css` | 8 |
| `src/styles/forged-nav-rail.css` | 6 |
| `src/styles/titan-motion.css` | 5 |
| `src/styles/flagship-screens.css` | 4 |
| `src/styles/forged-hud.css` | 4 |
| `src/styles/flagship-borderless-final.css` | 3 (reset layer) |
| `src/styles/flagship-shell.css` | 3 |
| `src/styles/flagship-tokens.css` | 2 |
| `src/components/ProgressRing.jsx` | 1 (SVG ring fill only; track is fill-less circle stroke, no dashed track) |

Legacy files keep rules for non-flagship surfaces; `.flagship-shell` final CSS + component updates override all interactive UI.