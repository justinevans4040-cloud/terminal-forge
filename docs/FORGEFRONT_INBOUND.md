# ForgeFront inbound labs

Terminal Forge remains an 18-track product. This wiring only adds:

- OS protocol `terminalforge://launch?token=...`
- Allowlisted scenarios: `tf-ai-ml-foundations-01`, `tf-ai-ml-data-01`
- Signed `LabEvidence` POST back to `http://127.0.0.1:17321/evidence`

HMAC secret: `FORGEFRONT_TF_HMAC_SECRET` or the shared dev secret (not for Store). Tokens must not contain shell commands.

Do not use inbound completion as a fake pass when the subject app is not listening.
