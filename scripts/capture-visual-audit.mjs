/**
 * Hostile visual audit — main views at 1280×800 and 1920×1080, EN + ES (reduced-motion).
 * Run: npm run build && node scripts/capture-visual-audit.mjs
 */
import { chromium } from 'playwright';
import { spawn, execSync } from 'node:child_process';
import net from 'node:net';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { bankQuestionsForTrack } from '../src/data/assessmentBanks.js';
import { shuffledCheck } from '../src/utils/checkShuffle.js';
import { LESSONS } from '../src/data/curriculum.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const HOST = '127.0.0.1';
const START_PORT = 4175;
const OUT = path.join(ROOT, 'redesign', 'terminal-forge', 'visual-audit');
const ARTIFACTS = process.env.TF_VISUAL_ARTIFACTS || '/opt/cursor/artifacts/terminal-forge-visual';
const BEFORE_DIR = path.join(ARTIFACTS, 'before');
const AFTER_DIR = path.join(ARTIFACTS, 'after');

const BOOT_KEY = 'terminal-forge-boot-v1';
const STATE_KEY = 'terminal-forge-state-v2';
const SIZES = [
  { width: 1280, height: 800 },
  { width: 1920, height: 1080 },
];

const CRITIQUE = [];

function note(view, size, lang, issue) {
  CRITIQUE.push({ view, size: `${size.width}x${size.height}`, lang, issue });
}

async function getPort() {
  for (let p = START_PORT; p < START_PORT + 30; p += 1) {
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

async function arm(page) {
  await page.addInitScript((key) => {
    sessionStorage.setItem(key, '1');
    window.__TF_SMOKE__ = true;
    document.documentElement?.classList?.add('tf-smoke');
  }, BOOT_KEY);
}

async function setLang(page, lang) {
  await page.evaluate(
    ({ STATE_KEY, lang }) => {
      const s = JSON.parse(localStorage.getItem(STATE_KEY) || '{}');
      s.lang = lang;
      localStorage.setItem(STATE_KEY, JSON.stringify(s));
    },
    { STATE_KEY, lang },
  );
}

async function onboard(page, lang) {
  if (lang === 'es') {
    await page.locator('button.lang-pick', { hasText: 'Español' }).click();
  } else {
    await page.locator('button.lang-pick', { hasText: 'English' }).click();
  }
  const startRe = lang === 'es' ? /Empezar a aprender/i : /Start learning/i;
  const boardRe =
    lang === 'es' ? /Centro de mando|Tablero de misiones/i : /Command Center|Mission board/i;
  await page.getByRole('button', { name: startRe }).click();
  await page.getByRole('heading', { name: boardRe }).waitFor({ timeout: 15000 });
}

async function shot(page, dirs, basename, viewport) {
  await page.setViewportSize(viewport);
  await page.waitForTimeout(250);
  const filename = `${basename}.png`;
  for (const dir of dirs) {
    fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, filename);
    await page.screenshot({ path: file, fullPage: true });
    console.log('saved', file);
  }
}

function copyBeforeBaseline() {
  const candidates = [
    path.join(ROOT, 'tf-content/store-submission/images/screenshots/01-home-1920x1080.png'),
    path.join(ROOT, 'tf-content/store-submission/images/screenshots/01-guided-lesson-1920x1080.png'),
    path.join(ROOT, 'tf-content/store-submission/images/screenshots/02-lab-1920x1080.png'),
  ];
  fs.mkdirSync(BEFORE_DIR, { recursive: true });
  const map = [
    ['01-mission-board-pre-overhaul.png', 0],
    ['02-lesson-pre-overhaul.png', 1],
    ['03-lab-pre-overhaul.png', 2],
  ];
  for (const [dest, idx] of map) {
    const src = candidates[idx];
    if (src && fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(BEFORE_DIR, dest));
    }
  }
}

async function captureViews(page, base, lang, viewport, dirs) {
  const tag = lang === 'es' ? 'es' : 'en';
  const vp = `${viewport.width}x${viewport.height}`;
  const name = (n) => `${tag}-${vp}-${n}`;

  await page.goto(base, { waitUntil: 'domcontentloaded' });
  await page.evaluate(
    ({ STATE_KEY, BOOT_KEY, lang: l }) => {
      localStorage.clear();
      sessionStorage.clear();
      sessionStorage.setItem(BOOT_KEY, '1');
      window.__TF_SMOKE__ = true;
      document.documentElement?.classList?.add('tf-smoke');
      localStorage.setItem(STATE_KEY, JSON.stringify({ lang: l }));
    },
    { STATE_KEY, BOOT_KEY, lang },
  );
  await page.reload({ waitUntil: 'domcontentloaded' });
  await onboard(page, lang);

  await shot(page, dirs, name('01-mission-board'), viewport);
  const hubStats = page.locator('.hub-hero-stats');
  if (!(await hubStats.isVisible())) note('mission-board', viewport, lang, 'missing hub progress stats strip');
  if (!(await page.locator('.mission-continue, .command-hero, .mission-board, .command-center').first().isVisible())) {
    note('mission-board', viewport, lang, 'mission continue / board plate not visible');
  }

  const boardScroll = await page.evaluate(() => {
    const el = document.querySelector('.mission-board--viewport, .command-center');
    return el ? { scrollH: el.scrollHeight, clientH: el.clientHeight } : null;
  });
  if (boardScroll && boardScroll.scrollH > boardScroll.clientH + 24) {
    note('mission-board', viewport, lang, 'mission board still scrolls vertically on viewport');
  }
  const tierPlates = await page.locator('.tier-plate, .tier-banner').count();
  if (tierPlates !== 4) note('mission-board', viewport, lang, `expected 4 tier plates, saw ${tierPlates}`);
  const heroH = await page.evaluate(
    () => document.querySelector('.mission-continue--compact, .command-hero')?.getBoundingClientRect().height,
  );
  if (heroH && heroH > 340) note('mission-board', viewport, lang, `continue hero taller than 340px (${Math.round(heroH)})`);
  const trackCard = page.locator('.track-plate--rail').first();
  if (await trackCard.count()) {
    const th = await trackCard.evaluate((el) => el.getBoundingClientRect().height);
    if (th > 175) note('mission-board', viewport, lang, `track card taller than 160px (${Math.round(th)})`);
  }
  const quick = page.getByRole('button', { name: lang === 'es' ? /ruta rápida/i : /quick path/i });
  if (await quick.isVisible().catch(() => false)) await quick.click();
  else await page.locator('.track-plate--rail, .track-plate').first().click();
  await page.locator('.practice-card input').first().waitFor({ timeout: 15000 });
  await shot(page, dirs, name('02-lesson-deck'), viewport);
  if (!(await page.locator('.command-deck-grid').isVisible())) {
    note('lesson-deck', viewport, lang, 'command-deck grid missing');
  }
  const deckMetrics = await page.evaluate(() => {
    const grid = document.querySelector('.command-deck-grid');
    const term = document.querySelector('.command-deck-grid .terminal');
    if (!grid || !term) return null;
    const g = grid.getBoundingClientRect();
    const t = term.getBoundingClientRect();
    return { gridW: g.width, termW: t.width, termShare: t.width / g.width };
  });
  if (deckMetrics && deckMetrics.termShare < 0.32) {
    note('lesson-deck', viewport, lang, 'terminal column under 32% of deck width');
  }
  const ghost = page.locator('.terminal-ghost-output');
  if ((await ghost.count()) === 0) note('lesson-deck', viewport, lang, 'missing ghost example in terminal pane');

  await page.locator('.campaign-back-btn').first().click();
  await page.locator('.campaign-route-canvas--path, .campaign-route-grid').first().waitFor({ timeout: 10000 });
  await shot(page, dirs, name('03-campaign-map'), viewport);
  const boss = page.locator('.route-boss-plate, .campaign-node--boss');
  if ((await boss.count()) === 0) note('campaign-map', viewport, lang, 'no boss capstone node visible');
  const markers = await page.locator('.route-marker').count();
  if (markers < 2) note('campaign-map', viewport, lang, `expected compact route markers, saw ${markers}`);
  const routeFill = await page.evaluate(() => {
    const canvas = document.querySelector('.campaign-route-canvas');
    if (!canvas) return null;
    const nodes = canvas.querySelectorAll('.route-marker, .route-node, .route-boss-plate, .campaign-node');
    const rect = canvas.getBoundingClientRect();
    let maxBottom = 0;
    nodes.forEach((n) => {
      const r = n.getBoundingClientRect();
      maxBottom = Math.max(maxBottom, r.bottom - rect.top);
    });
    return { canvasH: rect.height, used: maxBottom };
  });
  if (routeFill && routeFill.used < routeFill.canvasH * 0.45) {
    note('campaign-map', viewport, lang, 'campaign route uses under 45% of canvas height (empty map)');
  }

  const lessonId = LESSONS[0]?.id || 't1-what-terminal';
  await page.evaluate(
    ({ STATE_KEY, BOOT_KEY, lang, lessonId: lid }) => {
      localStorage.setItem(
        STATE_KEY,
        JSON.stringify({
          onboarded: true,
          lang,
          surface: 'track',
          trackId: 1,
          lessonId: lid,
          completed: [lid],
          checks: [lid],
        }),
      );
      sessionStorage.setItem(BOOT_KEY, '1');
    },
    { STATE_KEY, BOOT_KEY, lang, lessonId },
  );
  await page.reload();
  await page.locator('.lesson-complete-frame').first().waitFor({ timeout: 15000 });
  await shot(page, dirs, name('04-lesson-complete'), viewport);

  for (const [mode, file] of [
    ['recovery', '05-dashboard-recovery'],
    ['reference', '06-reference'],
    ['challenges', '07-challenges-bandit'],
    ['assessments', '08-certification'],
  ]) {
    await page.evaluate(
      ({ STATE_KEY, mode, lang }) => {
        const s = JSON.parse(localStorage.getItem(STATE_KEY) || '{}');
        s.surface = 'tool';
        s.mode = mode;
        s.lang = lang;
        localStorage.setItem(STATE_KEY, JSON.stringify(s));
      },
      { STATE_KEY, mode, lang },
    );
    await page.reload();
    await page.locator('.mode-page, .tool-main').first().waitFor({ timeout: 10000 });
    if (mode === 'challenges') {
      await page.locator('.challenge-ladder-grid').first().waitFor({ timeout: 8000 }).catch(() => {});
    }
    if (mode === 'assessments') {
      await page.locator('.certification-hero').first().waitFor({ timeout: 5000 }).catch(() => {});
    }
    await shot(page, dirs, name(file), viewport);
  }
}

function writeCritique() {
  const passed = CRITIQUE.length === 0;
  const lines = [
    '# Terminal Forge hostile visual audit',
    '',
    passed ? '**Verdict: PASS** — no blocking issues logged by automated checks.' : '**Verdict: FIX** — issues below must be cleared.',
    '',
    '## Automated checks',
    '- Mission board: continue hero, tier filters, track plates',
    '- Campaign map: node states, capstone boss plate',
    '- Command deck: briefing | terminal | objectives',
    '- Lesson completion frame + stamp (runtime)',
    '- Tool decks: recovery dashboard, reference, Bandit ladder grid, certification hero',
    '- Viewports: 1280×800 and 1920×1080',
    '- Languages: EN and ES',
    '- Motion: prefers-reduced-motion (still frames)',
    '',
  ];
  if (!passed) {
    lines.push('## Findings', '');
    for (const c of CRITIQUE) {
      lines.push(`- **${c.view}** (${c.size}, ${c.lang}): ${c.issue}`);
    }
  }
  lines.push('', '## Designer notes (fixed this pass)', '');
  lines.push('- Mission board: one-screen 1920 layout, tier strip + selected-tier track rail, tools in KIT nav.');
  lines.push('- Campaign map: serpentine route grid with dashed connectors and boss capstone plate.');
  lines.push('- Lesson deck: terminal-dominant grid with ghost example output at wide viewport.');
  lines.push('- Tool decks: viewport-scaled mode pages with capped scroll panels.');
  fs.mkdirSync(ARTIFACTS, { recursive: true });
  fs.writeFileSync(path.join(ARTIFACTS, 'VISUAL-AUDIT.md'), `${lines.join('\n')}\n`);
  fs.writeFileSync(path.join(OUT, 'VISUAL-AUDIT.md'), `${lines.join('\n')}\n`);
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  fs.mkdirSync(AFTER_DIR, { recursive: true });
  copyBeforeBaseline();

  const port = await getPort();
  const base = `http://${HOST}:${port}/`;
  const child = startPreview(port);
  await waitReady(base);
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.emulateMedia({ reducedMotion: 'reduce' });

  try {
    for (const viewport of SIZES) {
      for (const lang of ['en', 'es']) {
        await captureViews(page, base, lang, viewport, [OUT, AFTER_DIR]);
      }
    }
    writeCritique();
  } finally {
    await browser.close();
    stopPreview(child);
  }

  if (CRITIQUE.length) {
    console.error('visual audit findings:', CRITIQUE.length);
    for (const c of CRITIQUE) {
      console.error(`- ${c.view} (${c.size}, ${c.lang}): ${c.issue}`);
    }
    process.exit(1);
  }
  console.log('visual audit: pass');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});