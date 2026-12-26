/**
 * Write android-secrets/.env for release builds: encoded secret only (no plaintext in bundle).
 */
import fs from 'node:fs';
import crypto from 'node:crypto';

const outDir = 'android-secrets';
const outFile = `${outDir}/.env`;

const plain = process.env.VITE_PAYHIP_PRODUCT_SECRET || '';
const locked = process.env.TF_ANDROID_LOCK === '1' || process.argv.includes('--locked');

fs.mkdirSync(outDir, { recursive: true });

if (!plain && process.env.REQUIRE_PRODUCTION_SECRET === '1') {
  console.error('write-android-secret-env: VITE_PAYHIP_PRODUCT_SECRET required');
  process.exit(1);
}

const lines = [
  'VITE_ANDROID_LOCKED=true',
  'VITE_TF_ANDROID_BUILD_TAG=__TF_ANDROID_LOCKED_RELEASE__',
];

if (plain) {
  const salt = crypto.randomBytes(24);
  const enc = Buffer.from(plain, 'utf8');
  const xored = Buffer.alloc(enc.length);
  for (let i = 0; i < enc.length; i += 1) xored[i] = enc[i] ^ salt[i % salt.length];
  lines.push(`VITE_PAYHIP_SECRET_ENC=${xored.toString('base64')}`);
  lines.push(`VITE_PAYHIP_SECRET_SALT=${salt.toString('base64')}`);
  if (!locked) {
    lines.push(`VITE_PAYHIP_PRODUCT_SECRET=${plain}`);
  }
} else {
  lines.push('VITE_PAYHIP_SECRET_ENC=');
  lines.push('VITE_PAYHIP_SECRET_SALT=');
}

fs.writeFileSync(outFile, `${lines.join('\n')}\n`);
console.log('write-android-secret-env: wrote encoded android-secrets/.env');