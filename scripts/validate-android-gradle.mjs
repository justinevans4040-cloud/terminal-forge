/**
 * Smoke-test android/app/build.gradle syntax after hardening (no full SDK required).
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const appGradle = path.resolve('android/app/build.gradle');
const hardening = path.resolve('android/app/release-hardening.gradle');

if (!fs.existsSync(appGradle)) {
  console.error('validate-android-gradle: missing android/app/build.gradle');
  process.exit(1);
}
if (!fs.existsSync(hardening)) {
  console.error('validate-android-gradle: missing release-hardening.gradle');
  process.exit(1);
}

const body = fs.readFileSync(appGradle, 'utf8');
if (!body.includes("apply from: 'release-hardening.gradle'")) {
  console.error('validate-android-gradle: build.gradle missing apply from release-hardening.gradle');
  process.exit(1);
}
if (body.includes('minifyEnabled false') && body.match(/release\s*\{[\s\S]*?minifyEnabled false/)) {
  console.warn('validate-android-gradle: note: default Capacitor release still has minifyEnabled false (overridden in release-hardening.gradle)');
}

const gradlew = path.resolve('android/gradlew');
if (fs.existsSync(gradlew)) {
  const r = spawnSync('./gradlew', ['help', '--no-daemon'], {
    cwd: path.resolve('android'),
    encoding: 'utf8',
    timeout: 120000,
  });
  if (r.status !== 0) {
    console.error(r.stdout);
    console.error(r.stderr);
    process.exit(r.status || 1);
  }
  console.log('validate-android-gradle: ./gradlew help OK');
} else {
  console.log('validate-android-gradle: no gradlew (syntax-only check passed)');
}