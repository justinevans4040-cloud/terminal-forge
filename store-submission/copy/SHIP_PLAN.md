# Terminal Forge — Ship plan (vs full product bible)

**Product bible:** `store-submission/copy/PRODUCT_DESCRIPTION.md`  
**Current build:** thin Guided Lesson + simulated lab (18 lessons / 6 paths). That is a demo spine, not the full product.

## Hard rule (same as Python Pal)

Ship a Store-honest **v1** that teaches real skill through practice — then grow tracks/modes in updates. Do not claim all 10 modes + 18 tracks in 1.0.0 if they are not built.

## v1.0 Store slice (must ship)

| Mode | In v1? |
|------|--------|
| Guided Lesson Mode (rich cards, not command-only) | **Yes** |
| **Symbol Index** (plain-language marks, start→confident) | **Yes — required** |
| Interactive Terminal Lab (sim FS, alternatives, hints, reset) | **Yes** |
| Command Breakdown Mode | **Yes** (inline in lesson) |
| Challenge Mode | **Yes** (light: Guided + Assisted) |
| Troubleshooting Mode | Stretch / v1.1 |
| Project Mode | Stretch / v1.1 |
| Scenario Mission Mode | Later |
| Command Reference Mode | **Yes** (searchable subset of taught commands) |
| Assessment Mode | Later |
| Recovery and Safety Mode | Intro lesson only in v1 |

### Audience (non-negotiable)

- Vibe coders who want to understand how their products are built
- Anyone entering the industry
- Plain language first; industry jargon only on **Confident** symbol cards / later tracks
- Beginner → expert path without gatekeeping

### Curriculum in v1.0

- **Track 1** Terminal Foundations (full)
- **Track 2** Navigation and Paths (full)
- **Track 3** Files and Folders (core commands)
- Cross-cutting: Windows / Linux / Termux notes on every lesson
- EN + ES everywhere
- Progress per track (not one blob score)
- Safe simulation only — no real shell

### Packaging (Python Pal bar)

- Electron APPX, custom tiles (no Electron atom)
- Store listing + screenshots + logos
- `runFullTrust` justification: UI host only; terminal is simulated

## After cert / v1.1+

Troubleshoot → Projects → Scenarios → Assessments → remaining tracks (PowerShell deep, Termux, GitHub, SSH, security, caps).
