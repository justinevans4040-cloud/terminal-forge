/**
 * Android release: secret is XOR+base64 at build time (never embed plaintext VITE_PAYHIP_PRODUCT_SECRET).
 */
export function decodeXorBase64(encB64, saltB64) {
  if (!encB64 || !saltB64) return '';
  const enc = Uint8Array.from(atob(encB64), (c) => c.charCodeAt(0));
  const salt = Uint8Array.from(atob(saltB64), (c) => c.charCodeAt(0));
  const out = new Uint8Array(enc.length);
  for (let i = 0; i < enc.length; i += 1) out[i] = enc[i] ^ salt[i % salt.length];
  return new TextDecoder().decode(out);
}

export function productSecretFromEnv() {
  const enc = import.meta.env.VITE_PAYHIP_SECRET_ENC;
  const salt = import.meta.env.VITE_PAYHIP_SECRET_SALT;
  if (enc && salt) return decodeXorBase64(enc, salt);
  if (import.meta.env.DEV) return import.meta.env.VITE_PAYHIP_PRODUCT_SECRET || '';
  return import.meta.env.VITE_PAYHIP_PRODUCT_SECRET || '';
}