/**
 * Hostile audit on signed release APK: manifest, apksigner, decompile, gate + secret exposure.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execSync, spawnSync } from 'node:child_process';
import os from 'node:os';

const findings = [];
function finding(msg) {
  findings.push(msg);
}

const apkPath = process.argv[2];
if (!apkPath || !fs.existsSync(apkPath)) {
  console.error('usage: node scripts/audit-android-release.mjs <app-release.apk>');
  process.exit(1);
}

const auditSecret = process.env.AUDIT_PAYHIP_SECRET || '';
const forbidPlaceholder = process.env.REQUIRE_PRODUCTION_SECRET === '1';

function run(cmd, opts = {}) {
  return execSync(cmd, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], ...opts });
}

try {
  run(`apksigner verify --verbose "${apkPath}"`);
} catch (e) {
  finding(`apksigner verify failed: ${e.stderr || e.message}`);
}

let badging = '';
try {
  badging = run(`aapt2 dump badging "${apkPath}"`);
} catch {
  try {
    badging = run(`aapt dump badging "${apkPath}"`);
  } catch (e) {
    finding(`aapt badging failed: ${e.message}`);
  }
}

if (badging) {
  if (/application-debuggable\['true'\]/.test(badging)) finding('APK is debuggable');
  const perms = [...badging.matchAll(/uses-permission: name='([^']+)'/g)].map((m) => m[1]);
  const allowedExtra = /DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION$/;
  const unexpected = perms.filter(
    (p) => p !== 'android.permission.INTERNET' && !allowedExtra.test(p),
  );
  if (unexpected.length) finding(`unexpected permissions: ${unexpected.join(', ')}`);
  if (!perms.includes('android.permission.INTERNET')) finding('missing INTERNET permission');
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tf-apk-audit-'));
const outDir = path.join(tmp, 'out');

const apktool = spawnSync('apktool', ['d', '-f', apkPath, '-o', outDir], { encoding: 'utf8' });
if (apktool.status !== 0) {
  finding(`apktool decompile failed: ${apktool.stderr || apktool.stdout}`);
} else {
  const manifestXml = path.join(outDir, 'AndroidManifest.xml');
  if (fs.existsSync(manifestXml)) {
    const m = fs.readFileSync(manifestXml, 'utf8');
    if (/android:debuggable="true"/.test(m)) finding('manifest debuggable true');
    if (/android:allowBackup="true"/.test(m)) finding('manifest allowBackup true');
    if (/usesCleartextTraffic="true"/.test(m)) finding('manifest cleartext traffic allowed');
    if (!m.includes('network_security_config')) finding('missing networkSecurityConfig in manifest');
  }
  const nsc = path.join(outDir, 'res', 'xml', 'network_security_config.xml');
  if (fs.existsSync(nsc)) {
    const n = fs.readFileSync(nsc, 'utf8');
    if (!n.includes('payhip.com')) finding('network config missing payhip.com');
    if (/cleartextTrafficPermitted="true"/.test(n)) finding('network config allows cleartext');
  } else {
    finding('network_security_config.xml not in APK resources');
  }

  const walk = (dir, acc = []) => {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, ent.name);
      if (ent.isDirectory()) walk(p, acc);
      else acc.push(p);
    }
    return acc;
  };
  const files = walk(outDir);
  const assetJs = files.filter((f) => /assets\/public\/.+\.js$/.test(f.replace(/\\/g, '/')));
  let bundleText = '';
  for (const f of assetJs) bundleText += fs.readFileSync(f, 'utf8');

  if (
    !bundleText.includes('__TF_ANDROID_LOCKED_RELEASE__')
    && !bundleText.includes('VITE_TF_ANDROID_BUILD_TAG')
    && !bundleText.includes('VITE_ANDROID_LOCKED')
    && !/android.?locked/i.test(bundleText)
  ) {
    finding('release bundle missing android lock flag');
  }
  if (!/license-gate|tf-payhip-activation/i.test(bundleText)) {
    finding('release bundle missing license gate markers');
  }
  if (!/no_activation|misconfigured|activate/i.test(bundleText)) {
    finding('release bundle missing lock/gate copy (gate should block without key)');
  }
  if (!/product-secret-key/i.test(bundleText) && !/payhip\.com\/api/i.test(bundleText)) {
    finding('release bundle missing Payhip client wiring');
  }

  if (bundleText.includes('sourceMappingURL')) finding('source maps referenced in release bundle');

  if (auditSecret && auditSecret.length >= 8) {
    for (const f of files) {
      if (f.endsWith('.js') && f.includes('assets')) continue;
      const t = fs.readFileSync(f, 'utf8');
      if (t.includes(auditSecret)) {
        finding(`Payhip product secret verbatim in ${path.relative(outDir, f)}`);
      }
    }
    if (bundleText.includes(auditSecret)) {
      finding('Payhip product secret verbatim in web assets');
    }
    if (bundleText.includes('VITE_PAYHIP_PRODUCT_SECRET')) {
      finding('plaintext env key name embedded in web assets');
    }
  }
  if (forbidPlaceholder && bundleText.includes('ci-placeholder-not-for-store')) {
    finding('CI placeholder secret in release bundle');
  }

  const resStrings = files.filter((f) => f.endsWith('strings.xml'));
  for (const f of resStrings) {
    const t = fs.readFileSync(f, 'utf8');
    if (auditSecret && t.includes(auditSecret)) finding(`secret in Android string resource: ${f}`);
    if (t.includes('VITE_PAYHIP_PRODUCT_SECRET')) finding('env key name in string resources');
  }
}

try {
  fs.rmSync(tmp, { recursive: true, force: true });
} catch {
  /* */
}

if (findings.length) {
  console.error(`--- android release audit: ${findings.length} finding(s) ---`);
  for (const f of findings) console.error(f);
  process.exit(1);
}
console.log('android release audit: zero findings');