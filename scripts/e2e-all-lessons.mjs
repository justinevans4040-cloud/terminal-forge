/**
 * Playwright: every lesson EN + ES — open via saved state, run taught practice, expect pass.
 */
import { chromium } from 'playwright';
import { spawn, execSync } from 'node:child_process';
import net from 'node:net';
import { LESSONS, TRACKS } from '../src/data/curriculum.js';
import { ALL_MISSIONS } from '../src/data/missions/index.js';
import { primaryTaughtCommand } from '../src/utils/taughtCommand.js';

const HOST = '127.0.0.1';
const START_PORT = 4195;
const BOOT_KEY = 'terminal-forge-boot-v1';
const STATE_KEY = 'terminal-forge-state-v2';

function primaryAccept(lesson) {
  try {
    return primaryTaughtCommand(lesson);
  } catch {
    const acc = lesson.practice?.accept || [];
    const first = acc.find((a) => (typeof a === 'string' ? a : a.cmd));
    return typeof first === 'string' ? first : first?.cmd;
  }
}

async function getPort() {
  for (let p = START_PORT; p < START_PORT + 40; p += 1) {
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

async function waitReady(url) {
  const t0 = Date.now();
  while (Date.now() - t0 < 30000) {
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

async function openLesson(page, lesson, lang) {
  await page.evaluate(
    ({ lesson, lang, STATE_KEY, BOOT_KEY }) => {
      sessionStorage.setItem(BOOT_KEY, '1');
      const state = {
        lang,
        onboarded: true,
        mode: 'lessons',
        surface: 'track',
        trackId: lesson.track,
        lessonId: lesson.id,
        completed: [],
        checks: [],
        checkMisses: [],
      };
      localStorage.setItem(STATE_KEY, JSON.stringify(state));
    },
    { lesson, lang, STATE_KEY, BOOT_KEY },
  );
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.locator('.practice-card input').first().waitFor({ timeout: 15000 });
}

async function runLessonPractice(page, cmd) {
  const input = page.locator('.practice-card input').first();
  await input.fill(cmd);
  await input.press('Enter');
  await page.locator('.practice-card .status').filter({ hasText: /Correct|Correcto|Step|Paso|listo/i }).waitFor({
    timeout: 12000,
  });
}

async function main() {
  const langs = process.argv.includes('--es-only') ? ['es'] : process.argv.includes('--en-only') ? ['en'] : ['en', 'es'];
  await new Promise((res, rej) => {
    spawn('npm run build', { shell: true, stdio: 'inherit' }).on('exit', (c) => (c === 0 ? res() : rej(new Error('build'))));
  });
  const port = await getPort();
  const base = `http://${HOST}:${port}/`;
  const child = startPreview(port);
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(() => {
    window.__TF_SMOKE__ = true;
  });
  let failed = 0;
  try {
    await waitReady(base);
    await page.goto(base, { waitUntil: 'domcontentloaded' });
    for (const lang of langs) {
      for (const lesson of LESSONS) {
        const cmd = primaryAccept(lesson);
        if (!cmd) {
          console.error('no accept', lesson.id);
          failed += 1;
          continue;
        }
        try {
          await openLesson(page, lesson, lang);
          await runLessonPractice(page, cmd);
          console.log(`ok ${lang} ${lesson.id}`);
        } catch (e) {
          console.error(`FAIL ${lang} ${lesson.id}`, cmd, e.message);
          failed += 1;
        }
      }
    }
    for (const mission of ALL_MISSIONS) {
      await page.goto(base);
      await page.evaluate(
        ({ STATE_KEY, BOOT_KEY }) => {
          sessionStorage.setItem(BOOT_KEY, '1');
          localStorage.setItem(
            STATE_KEY,
            JSON.stringify({ onboarded: true, lang: 'en', surface: 'tool', mode: 'troubleshoot' }),
          );
        },
        { STATE_KEY, BOOT_KEY },
      );
      await page.reload();
    }
  } finally {
    await browser.close();
    stopPreview(child);
  }
  if (failed) process.exit(1);
  console.log('e2e all lessons ok');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});