/**
 * Hostile visual audit — main views at 1280×800 and 1920×1080 (reduced-motion on).
 * Run: npm run build && node scripts/capture-visual-audit.mjs
 */
import { chromium } from 'playwright';
import { spawn, execSync } from 'node:child_process';
import net from 'node:net';
import path from 'node:path';
import fs from 'node:fs';
import { bankQuestionsForTrack } from '../src/data/assessmentBanks.js';
import { shuffledCheck } from '../src/utils/checkShuffle.js';

const HOST = '127.0.0.1';
const START_PORT = 4175;
const BOOT_KEY = 'terminal-forge-boot-v1';
const STATE_KEY = 'terminal-forge-state-v2';
const OUT = path.join('redesign', 'terminal-forge', 'visual-audit');

const VIEWS = [
  { id: 'hub', shot: async (page) => page.goto(page.url().split('#')[0]) },
];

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

async function arm(page) {
  await page.addInitScript((key) => {
    sessionStorage.setItem(key, '1');
    window.__TF_SMOKE__ = true;
  }, BOOT_KEY);
}

async function onboard(page) {
  await page.getByRole('button', { name: /Start learning|Empezar/i }).click();
  await page.getByRole('heading', { name: /Mission board|Tablero de misiones/i }).waitFor({ timeout: 15000 });
}

async function shot(page, name, viewport) {
  await page.setViewportSize(viewport);
  await page.waitForTimeout(200);
  const file = path.join(OUT, `${viewport.width}x${viewport.height}-${name}`);
  await page.screenshot({ path: `${file}.png`, fullPage: true });
  console.log('saved', `${file}.png`);
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const port = await getPort();
  const base = `http://${HOST}:${port}/`;
  const child = startPreview(port);
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await arm(page);

  const sizes = [
    { width: 1280, height: 800 },
    { width: 1920, height: 1080 },
  ];

  try {
    for (const viewport of sizes) {
      await page.setViewportSize(viewport);
      await page.goto(base, { waitUntil: 'domcontentloaded' });
      await onboard(page);
      await shot(page, '01-mission-board', viewport);

      await page.getByRole('button', { name: /Resume mission|Reanudar misión|Start quick path|Continue quick path/i })
        .first()
        .click()
        .catch(() => page.locator('.track-plate').first().click());
      await page.locator('.practice-card input').first().waitFor({ timeout: 15000 });
      await shot(page, '02-lesson-deck', viewport);

      await page.locator('button.campaign-back-btn, button:has-text("Campaign map"), button:has-text("Mapa de campaña")')
        .first()
        .click()
        .catch(() => page.locator('header.track-bar button.back-btn').click());
      await page.locator('.campaign-grid').first().waitFor({ timeout: 10000 }).catch(() => {});
      await shot(page, '03-campaign-map', viewport);

      await page.evaluate(
        ({ STATE_KEY, BOOT_KEY }) => {
          localStorage.setItem(
            STATE_KEY,
            JSON.stringify({ onboarded: true, lang: 'en', surface: 'tool', mode: 'challenges' }),
          );
          sessionStorage.setItem(BOOT_KEY, '1');
        },
        { STATE_KEY, BOOT_KEY },
      );
      await page.reload();
      await page.locator('.mode-page').waitFor({ timeout: 10000 });
      await shot(page, '04-challenges-bandit', viewport);

      for (const [mode, file] of [
        ['reference', '05-reference'],
        ['assessments', '06-assessments'],
      ]) {
        await page.evaluate(
          ({ STATE_KEY, mode }) => {
            const s = JSON.parse(localStorage.getItem(STATE_KEY) || '{}');
            s.surface = 'tool';
            s.mode = mode;
            localStorage.setItem(STATE_KEY, JSON.stringify(s));
          },
          { STATE_KEY, mode },
        );
        await page.reload();
        await page.locator('.mode-page, .tool-main').waitFor({ timeout: 10000 });
        if (mode === 'assessments') {
          const bank = bankQuestionsForTrack(1);
          const qs = page.locator('.assessment-q');
          const n = await qs.count();
          for (let q = 0; q < n; q += 1) {
            const item = bank[q];
            const display = item
              ? shuffledCheck(item.id, {
                  question: item.question,
                  choices: item.choices,
                  answer: item.answer,
                  explain: item.explain,
                })
              : { answer: 0 };
            await qs.nth(q).locator('.choice').nth(display.answer).click();
          }
        }
        await shot(page, file, viewport);
      }
    }
  } finally {
    await browser.close();
    stopPreview(child);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});