# Terminal Forge — Flagship UI design direction

Branch: `cursor/tf-flagship-ui` (presentation only; no lesson, progress, licensing or i18n logic changes).

## Quality bar

Flagship $30 desktop-learning product: Warp / Raycast / Linear density and polish, Duolingo-style campaign path game feel. **No outlined boxes, hairline borders, or registration-frame cards.** Grouping = filled graphite surfaces, elevation, glow, and spacing. Pills for nav, tags, CTAs, badges, and stat chips.

## Color

| Token | Value | Use |
|-------|-------|-----|
| `--void` | `#0A0B0C` | App backdrop |
| `--fill-1` | `#101213` | Rail, recessed wells |
| `--fill-2` | `#16181A` | Primary surfaces, pills |
| `--fill-3` | `#1E2226` | Raised cards |
| `--fill-4` | `#262B30` | Hover lift |
| `--accent` | `#FF5B1F` | Active nav, path glow, boss |
| `--accent-hover` | `#FF8A4C` | Hover emphasis |
| `--ink` | `#EFEBE3` | Primary text |
| `--muted` | `#B4BBC1` | Secondary text |

## Type scale (clamp for 1280 → 1920)

| Role | Font | Desktop (1920) | Notes |
|------|------|----------------|-------|
| Display hero | Chakra Petch / Barlow Condensed | 64–96px | Command Center title line |
| H1 screen |同上 | 40–56px | Tool heroes |
| H2 section | Space Grotesk | 24–32px | Deck headers |
| UI body | Space Grotesk | 15–17px | Cards, briefing |
| Mono / terminal | JetBrains Mono | 13–15px | Terminal, stats, badges |

## Spacing (4px grid)

- `--space-1` 4px · `--space-2` 8px · `--space-3` 12px · `--space-4` 16px · `--space-5` 24px · `--space-6` 32px · `--space-7` 48px · `--space-8` 64px

## Surface elevation (no strokes)

1. **Void** — page background + parallax grid at 3% opacity  
2. **Base** — `#16181A` + soft shadow `0 12px 40px rgba(0,0,0,.45)`  
3. **Raised** — gradient `#1E2226 → #16181A` + inset highlight 4% white  
4. **Accent** — `#FF5B1F` gradient + outer glow `0 0 40px rgba(255,91,31,.35)`  
5. **Terminal glass** — dark well + CRT sheen overlay + echo glow on success  

## Motion tokens

| Token | Value | Use |
|-------|-------|-----|
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Entrances |
| `--dur-fast` | 200ms | Pill press |
| `--dur-med` | 280ms | Page slide-fade |
| `--dur-slow` | 600ms | XP meter fill |
| Reduced motion | All animations → instant; still frames in audit |

Micro-interactions: hover lift `translateY(-2px)` + brightness; pill `:active` scale `.98`; count-up on stats; skeleton shimmer on loading plates; TicketToast for XP/unlock.

## Screen architecture

1. **Shell** — Frameless custom title bar + pill nav rail + stage with slide-fade transitions.  
2. **Command Center** — Cinematic hero: live typing terminal (next lesson command), one hero FX (ToolpathSparks), giant Resume pill, XP meter, streak flame, today's drill, unlock rail, four tier **banners** with code-drawn emblems.  
3. **Campaign map** — Full-panel winding path, packet motion on SVG, medallion nodes (complete / current / locked), pill labels in grid cells, boss medallion, parallax grid.  
4. **Lesson** — Typographic briefing cards + inline command chips; terminal column with CRT glass, echo glow, XP burst on step pass.  
5. **Tool modes** — Hero header (emblem + stat pill row), filled content wells, no empty plates.

## Self-critique checklist (pre-ship)

For each capture at 1280×800 and 1920×1080:

- Would this sit next to Warp / Raycast / Linear?  
- Any dead band > 15% viewport?  
- Type large enough at arm's length?  
- Overlapping labels on map?  
- Any visible 1px border or outline?  
- Motion respectful of `prefers-reduced-motion`?