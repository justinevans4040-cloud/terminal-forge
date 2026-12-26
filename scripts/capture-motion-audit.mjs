/**
 * Motion audit — Playwright recordVideo (30fps) at 1280×800 and 1920×1080.
 * Output: {view}-{width}x{height}.webm under TF_MOTION_ARTIFACTS (default redesign/.../motion-audit).
 */
import { chromium } from 'playwright';
import { spawn, execSync } from 'node:child_process';
import net from 'node:net';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import {
  assertBuildStamp,
  assertFlagshipHub,
  assertFlagshipMap,
  assertFlagshipLesson,
  assertNoLegacyHubChrome,
} from './audit-flagship-dom.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const EXPECTED_SHA = process.env.GITHUB_SHA?.slice(0, 7) || '';
const ROOT = path.join(__dirname, '..');
const HOST = '127.0.0.1';
const START_PORT = 4195;
const OUT =
  process.env.TF_MOTION_ARTIFACTS || path.join(ROOT, 'redesign', 'terminal-forge', 'motion-audit');
const CURSOR_ARTIFACTS = '/opt/cursor/artifacts/terminal-forge-motion';

const BOOT_KEY = 'terminal-forge-boot-v1';
const STATE_KEY = 'terminal-forge-state-v2';
const VIEWPORTS = [
  { width: 1920, height: 1080 },
  { width: 1280, height: 800 },
];

async function getPort() {
  for (let p = START_PORT; p < START_PORT + 25; p += 1) {
    const ok = await new Promise((resolve) => {
      const s = net.createServer();
      s.unref();
      s.on('error', () => resolve(false));
      s.listen(p, HOST, () => s.close(() => resolve(true)));
    });
    if (ok) return p;
  }
  throw new Error('no port');
}

function startPreview(port) {
  const isWin = process.platform === 'win32';
  return spawn(`npm run preview -- --host ${HOST} --port ${port}`, {
    shell: true,
    stdio: 'ignore',
    detached: !isWin,
    cwd: ROOT,
  });
}

function stopPreview(child) {
  if (!child?.pid) return;
  try {
    if (process.platform === 'win32') execSync(`taskkill /pid ${child.pid} /T /F`, { stdio: 'ignore' });
    else process.kill(-child.pid, 'SIGKILL');
  } catch {
    child.kill('SIGKILL');
  }
}

async function waitReady(url) {
  const t0 = Date.now();
  while (Date.now() - t0 < 35000) {
    try {
      const r = await fetch(url);
      if (r.ok) return;
    } catch {
      /* */
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error('preview timeout');
}

function vpTag(v) {
  return `${v.width}x${v.height}`;
}

function outPath(view, v) {
  return path.join(OUT, `${view}-${vpTag(v)}.webm`);
}

async function saveVideo(page, context, view, v) {
  const dest = outPath(view, v);
  const vid = page.video();
  await context.close();
  if (!vid) throw new Error(`no video for ${view}`);
  const raw = await vid.path();
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(raw, dest);
  console.log('saved', dest);
  return dest;
}

async function freshContext(browser, v, { reducedMotion = false } = {}) {
  const context = await browser.newContext({
    viewport: { width: v.width, height: v.height },
    recordVideo: {
      dir: path.join(OUT, '_raw'),
      size: { width: v.width, height: v.height },
    },
    reducedMotion: reducedMotion ? 'reduce' : 'no-preference',
  });
  const page = await context.newPage();
  if (reducedMotion) await page.emulateMedia({ reducedMotion: 'reduce' });
  else await page.emulateMedia({ reducedMotion: 'no-preference' });
  return { context, page };
}

async function onboard(page) {
  await page.locator('button.lang-pick', { hasText: 'English' }).click();
  await page.getByRole('button', { name: /Start learning/i }).click();
  await page.getByRole('heading', { name: /Command Center/i }).waitFor({ timeout: 20000 });
}

async function verifyHubDom(page) {
  await assertNoLegacyHubChrome(page);
  const stamp = await assertBuildStamp(page, { expectedSha: EXPECTED_SHA || undefined });
  console.log('motion-audit build stamp:', stamp, EXPECTED_SHA ? `(expected ${EXPECTED_SHA})` : '');
  await assertFlagshipHub(page);
}

async function recordBoot(browser, base, v) {
  const { context, page } = await freshContext(browser, v);
  await page.goto(base, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2800);
  return saveVideo(page, context, 'boot', v);
}

async function recordCommandCenterIdle(browser, base, v) {
  const { context, page } = await freshContext(browser, v);
  await page.addInitScript(() => {
    window.__TF_SMOKE__ = false;
  });
  await page.goto(base, { waitUntil: 'domcontentloaded' });
  await onboard(page);
  await verifyHubDom(page);
  await page.locator('.command-hero--motion, .command-hero').first().waitFor({ timeout: 15000 });
  await page.waitForTimeout(5200);
  return saveVideo(page, context, 'command-center-idle', v);
}

async function recordPills(browser, base, v) {
  const { context, page } = await freshContext(browser, v);
  await page.goto(base, { waitUntil: 'domcontentloaded' });
  await onboard(page);
  await verifyHubDom(page);
  const tier = page.locator('.tier-banner').first();
  await tier.waitFor({ timeout: 10000 });
  await tier.hover();
  await page.waitForTimeout(400);
  await tier.click({ delay: 120 });
  await page.waitForTimeout(300);
  const resume = page.getByRole('button', { name: /Resume mission|Start drill|Open drills/i }).first();
  if (await resume.isVisible().catch(() => false)) {
    await resume.hover();
    await page.waitForTimeout(350);
    await resume.click({ delay: 100 }).catch(() => {});
  }
  await page.waitForTimeout(800);
  return saveVideo(page, context, 'pill-hover-press', v);
}

async function recordCampaignMap(browser, base, v) {
  const { context, page } = await freshContext(browser, v);
  await page.goto(base, { waitUntil: 'domcontentloaded' });
  await onboard(page);
  await page.evaluate(
    ({ STATE_KEY }) => {
      const s = JSON.parse(localStorage.getItem(STATE_KEY) || '{}');
      s.surface = 'track';
      s.trackId = 1;
      s.lessonId = null;
      localStorage.setItem(STATE_KEY, JSON.stringify(s));
    },
    { STATE_KEY },
  );
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.locator('.campaign-route-canvas--flagship, .campaign-route-canvas--path').first().waitFor({
    timeout: 15000,
  });
  await assertFlagshipMap(page);
  await page.waitForTimeout(4500);
  return saveVideo(page, context, 'campaign-map', v);
}

async function recordLessonOpen(browser, base, v) {
  const { context, page } = await freshContext(browser, v);
  await page.goto(base, { waitUntil: 'domcontentloaded' });
  await onboard(page);
  await page.getByRole('button', { name: /Start quick path|Continue quick path/i }).click();
  await page.locator('.lesson-deck--wide, .command-deck-grid').first().waitFor({ timeout: 15000 });
  await assertFlagshipLesson(page);
  await page.waitForTimeout(2800);
  return saveVideo(page, context, 'lesson-open', v);
}

async function recordLessonCheck(browser, base, v) {
  const { context, page } = await freshContext(browser, v);
  await page.goto(base, { waitUntil: 'domcontentloaded' });
  await onboard(page);
  const quick = page.getByRole('button', { name: /Start quick path|Continue quick path/i });
  await quick.click();
  await page.locator('.practice-card input').first().waitFor({ timeout: 15000 });
  await page.locator('.practice-card input').first().fill('whoami');
  await page.locator('.practice-card input').first().press('Enter');
  await page
    .locator('.practice-card .status')
    .filter({ hasText: /Correct|Correcto/i })
    .waitFor({ timeout: 12000 });
  await page.locator('.xp-burst').first().waitFor({ timeout: 4000 }).catch(() => {});
  await page.waitForTimeout(600);
  const choices = page.locator('.command-deck-grid .choices button.choice');
  const n = await choices.count();
  const passRe = /check passed|comprobación superada/i;
  const msg = page.locator('.command-deck-grid .check-msg');
  if (n > 1) {
    await choices.nth(0).click();
    await page.waitForTimeout(700);
  }
  for (let i = 0; i < n; i += 1) {
    // eslint-disable-next-line no-await-in-loop
    await choices.nth(i).click();
    // eslint-disable-next-line no-await-in-loop
    const ok = await msg.filter({ hasText: passRe }).isVisible().catch(() => false);
    if (ok) break;
    // eslint-disable-next-line no-await-in-loop
    await page.waitForTimeout(450);
  }
  await page.locator('.check-pass-fx, .check-pass-fx__xp').first().waitFor({ timeout: 8000 });
  await page.waitForTimeout(1400);
  return saveVideo(page, context, 'lesson-check-burst', v);
}

async function recordReducedMotionHub(browser, base, v) {
  const { context, page } = await freshContext(browser, v, { reducedMotion: true });
  await page.goto(base, { waitUntil: 'domcontentloaded' });
  await onboard(page);
  await page.waitForTimeout(2500);
  return saveVideo(page, context, 'hub-reduced-motion', v);
}

const RECORDERS = [
  ['boot', recordBoot],
  ['command-center-idle', recordCommandCenterIdle],
  ['pill-hover-press', recordPills],
  ['campaign-map', recordCampaignMap],
  ['lesson-open', recordLessonOpen],
  ['lesson-check-burst', recordLessonCheck],
  ['hub-reduced-motion', recordReducedMotionHub],
];

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  fs.mkdirSync(CURSOR_ARTIFACTS, { recursive: true });
  const port = await getPort();
  const base = `http://${HOST}:${port}/`;
  const child = startPreview(port);
  await waitReady(base);
  const browser = await chromium.launch({ headless: true });

  const manifest = [];
  try {
    for (const v of VIEWPORTS) {
      for (const [name, fn] of RECORDERS) {
        try {
          const p = await fn(browser, base, v);
          manifest.push(p);
          const baseName = path.basename(p);
          fs.copyFileSync(p, path.join(CURSOR_ARTIFACTS, baseName));
        } catch (e) {
          console.error(`motion clip failed ${name} ${vpTag(v)}:`, e.message);
          throw e;
        }
      }
    }
    fs.writeFileSync(
      path.join(OUT, 'MOTION-MANIFEST.json'),
      JSON.stringify({ videos: manifest.map((p) => path.basename(p)) }, null, 2),
    );
    fs.writeFileSync(path.join(CURSOR_ARTIFACTS, 'MOTION-MANIFEST.json'), fs.readFileSync(path.join(OUT, 'MOTION-MANIFEST.json')));
  } finally {
    await browser.close();
    stopPreview(child);
  }
  console.log('motion audit: ok', manifest.length, 'videos');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});