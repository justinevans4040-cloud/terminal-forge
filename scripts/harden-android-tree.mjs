/**
 * Apply release hardening to a Capacitor-generated android/ tree.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('android');
const app = path.join(root, 'app');
const main = path.join(app, 'src', 'main');
const manifestPath = path.join(main, 'AndroidManifest.xml');
const buildGradlePath = path.join(app, 'build.gradle');
const overlay = path.resolve('android-hardening');

const HARDEN_MARKER = '// terminal-forge-release-hardening';
const LEGACY_SIGNING = /    signingConfigs \{\s*release \{[\s\S]*?    \}\s*\}\s*\n/;

function die(msg) {
  console.error(`harden-android: ${msg}`);
  process.exit(1);
}

if (!fs.existsSync(manifestPath)) die(`missing ${manifestPath} — run cap sync first`);

fs.mkdirSync(path.join(main, 'res', 'xml'), { recursive: true });
fs.copyFileSync(
  path.join(overlay, 'res', 'xml', 'network_security_config.xml'),
  path.join(main, 'res', 'xml', 'network_security_config.xml'),
);
fs.copyFileSync(path.join(overlay, 'app', 'proguard-rules.pro'), path.join(app, 'proguard-rules.pro'));
fs.copyFileSync(path.join(overlay, 'app', 'release-hardening.gradle'), path.join(app, 'release-hardening.gradle'));

const mainJavaDir = path.join(main, 'java', 'com', 'forgefront', 'terminalforge');
fs.mkdirSync(mainJavaDir, { recursive: true });
fs.copyFileSync(path.join(overlay, 'app', 'MainActivity.java'), path.join(mainJavaDir, 'MainActivity.java'));

let manifest = fs.readFileSync(manifestPath, 'utf8');

manifest = manifest.replace(/<uses-permission[^>]*\/>/g, '');
if (!manifest.includes('android.permission.INTERNET')) {
  manifest = manifest.replace(
    /<manifest([^>]*)>/,
    `<manifest$1>\n    <uses-permission android:name="android.permission.INTERNET" />`,
  );
}

manifest = manifest.replace(
  /<application([^>]*)>/,
  (_, attrs) => {
    let a = attrs
      .replace(/\s*android:allowBackup="[^"]*"/g, '')
      .replace(/\s*android:usesCleartextTraffic="[^"]*"/g, '')
      .replace(/\s*android:networkSecurityConfig="[^"]*"/g, '');
    return `<application${a} android:allowBackup="false" android:usesCleartextTraffic="false" android:networkSecurityConfig="@xml/network_security_config">`;
  },
);

if (!manifest.includes('xmlns:tools')) {
  manifest = manifest.replace(/<manifest/, '<manifest xmlns:tools="http://schemas.android.com/tools"');
}
manifest = manifest.replace(
  /<application/,
  '<application tools:replace="android:allowBackup,android:usesCleartextTraffic,android:networkSecurityConfig"',
);

fs.writeFileSync(manifestPath, manifest);

let gradle = fs.readFileSync(buildGradlePath, 'utf8');

// Remove broken legacy regex patch (duplicate signingConfigs / mangled release blocks).
gradle = gradle.replace(LEGACY_SIGNING, '');
gradle = gradle.replace(/\n\/\/ terminal-forge-release-hardening\n?/g, '\n');
gradle = gradle.replace(/\napply from: 'release-hardening\.gradle'\n?/g, '\n');

if (!gradle.includes(HARDEN_MARKER)) {
  gradle = `${gradle.trimEnd()}\napply from: 'release-hardening.gradle'\n${HARDEN_MARKER}\n`;
}

fs.writeFileSync(buildGradlePath, gradle);

console.log('harden-android: manifest, MainActivity, release-hardening.gradle apply');