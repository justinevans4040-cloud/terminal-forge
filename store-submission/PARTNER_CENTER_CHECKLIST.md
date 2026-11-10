# Terminal Forge — Partner Center checklist

| Item | Value |
|------|--------|
| Product | **Terminal Forge** |
| Identity | `ForgeFrontSystems.TerminalForge` |
| Publisher | `CN=8E906094-1F36-496B-A889-858E25A1FCB3` (ForgeFront Systems) |
| Version | **1.0.0.0** (first submission) |
| Ads | None |
| Account | Not required |
| Content | Simulated terminal lessons only (no real shell execution) |

## Package
- Build: `npm run dist:appx`
- Custom APPX tiles in `electron/buildResources/appx/` (required — avoid 10.1.1.11 default Electron icons)
- Declare **runFullTrust** — paste justification from `copy/listing-en-US.md`

## Store logos / screenshots
Generate logos: `npm run assets:store`  
Capture screenshots after UI polish (1920×1080 Desktop).

## Copy
`store-submission/copy/listing-en-US.md`
