# Android release secrets (never commit)

Copy `.env.example` locally for dev only. CI reads from GitHub Actions secrets.

## GitHub Actions secrets

| Secret | Purpose |
|--------|---------|
| `VITE_PAYHIP_PRODUCT_SECRET` | Payhip product secret (encoded into the bundle at build time) |
| `ANDROID_RELEASE_KEYSTORE_BASE64` | Base64 of `release.jks` (RSA 4096, alias `terminalforge`) |
| `ANDROID_KEYSTORE_PASSWORD` | Keystore password |
| `ANDROID_KEY_ALIAS` | Key alias (`terminalforge`) |
| `ANDROID_KEY_PASSWORD` | Key password |

`keystore.properties` lives in `android/`; `storeFile` is relative to the `app` module (use `../keystore/release.jks`).

Generate keystore (run locally once, store in password manager + GH secrets):

```bash
keytool -genkeypair -v -keystore release.jks -alias terminalforge \
  -keyalg RSA -keysize 4096 -validity 10000 -storetype JKS
base64 -w0 release.jks  # paste into ANDROID_RELEASE_KEYSTORE_BASE64
```