# Handoff — Terminal Forge product page (paused)

## Goal
Add Terminal Forge to ForgeFront product catalog / landing. App footer already points at the live URL.

## Live URL (intended)
https://justinevans4040-cloud/wakecodex/forgefront-systems/terminal-forge.html  
Full: https://justinevans4040-cloud.github.io/wakecodex/forgefront-systems/terminal-forge.html

## Catalog
https://justinevans4040-cloud.github.io/wakecodex/forgefront-systems/products.html

## Repo state
- Repo: `justinevans4040-cloud/wakecodex`
- Branch: `gh-pages`
- Commit: `ae32c6f` — adds:
  - `forgefront-systems/terminal-forge.html`
  - `assets/product-terminal-forge.svg`
  - Terminal Forge entry + `page:` deep-link in `forgefront-systems/products.html`
- Local clone used: `%TEMP%\wakecodex-ffs` (branch `publish-tf-product`)

## Blocker
GitHub Pages build status: **errored** (“Page build failed.”). Last successful Pages build was `bb29193` (2026-08-04). Site still serves that older publish, so new page 404s until Pages succeeds.

## App wiring (done, local)
`terminal-forge` footer → product page URL above (`src/App.jsx`).

## Resume rule
Do not guess Pages fixes. Get the real Pages error once, fix only that, stop.
