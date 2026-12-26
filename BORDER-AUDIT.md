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