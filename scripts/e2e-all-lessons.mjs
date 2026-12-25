/**
 * Playwright: every lesson EN + ES — open via saved state, run taught practice, expect pass.
 * Wrong command must fail; capstone steps run in order.
 */
import { chromium } from 'playwright';
import { spawn, execSync } from 'node:child_process';
import net from 'node:net';
import { LESSONS, TRACKS } from '../src/data/curriculum.js';
import { ALL_MISSIONS } from '../src/data/missions/index.js';
import { primaryTaughtCommand } from '../src/utils/taughtCommand.js';
import { CAPSTONE_LABS, capstoneStepCommandsForLesson } from '../src/data/capstoneLabs.js';
import { lessonUsesShell } from '../src/data/lessonLabs.js';

const HOST = '127.0.0.1';
/** Practice lab Run button (EN / ES). */
const RUN_BTN_RE = /^(Run|Ejecutar)$/;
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

function lessonUsesNano(cmd) {
  return cmd && /^nano(\s|$)/i.test(cmd.trim());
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

async function armBootSkip(page) {
  await page.addInitScript((key) => {
    try {
      sessionStorage.setItem(key, '1');
    } catch {
      /* */
    }
    window.__TF_SMOKE__ = true;
    document.documentElement?.classList?.add('tf-smoke');
  }, BOOT_KEY);
}

async function waitAppInteractive(page) {
  await page.waitForFunction(
    () => {
      const shell = document.querySelector('.app-shell');
      return shell && !shell.hasAttribute('inert');
    },
    undefined,
    { timeout: 35000 },
  );
}

async function seedLesson(page, lesson, lang) {
  let lastErr;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      await page.evaluate(
        ({ lesson, lang, STATE_KEY, BOOT_KEY }) => {
          sessionStorage.setItem(BOOT_KEY, '1');
          window.__TF_SMOKE__ = true;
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
      await waitAppInteractive(page);
      await page.locator('.practice-card input').first().waitFor({ timeout: 20000 });
      return;
    } catch (err) {
      lastErr = err;
      await page.waitForTimeout(800);
    }
  }
  throw lastErr;
}

async function runPracticeInput(page, cmd) {
  const card = page.locator('.practice-card').first();
  const input = card.locator('input').first();
  const runBtn = card.getByRole('button', { name: RUN_BTN_RE });
  await input.fill(cmd);
  const statusBefore = ((await card.locator('.status').textContent().catch(() => '')) || '').trim();
  const outBefore = ((await card.locator('pre').textContent().catch(() => '')) || '').trim();
  await runBtn.click();
  await page.waitForFunction(
    ({ prevStatus, prevOut }) => {
      const cardEl = document.querySelector('.practice-card');
      if (!cardEl) return false;
      const st = (cardEl.querySelector('.status')?.textContent || '').trim();
      const out = (cardEl.querySelector('pre')?.textContent || '').trim();
      return st !== prevStatus || out !== prevOut;
    },
    { prevStatus: statusBefore, prevOut: outBefore },
    { timeout: 12000 },
  );
}

async function expectPracticeSuccess(page) {
  const card = page.locator('.practice-card').first();
  const okRe = /Correct|Correcto|works too|That works too|También vale|también/i;
  await card.locator('.status').filter({ hasText: okRe }).waitFor({ timeout: 20000 });
}

async function expectPracticeFailure(page) {
  const card = page.locator('.practice-card').first();
  const failRe = /Not quite|todavía|sin la guía|Compare|Compara|Enter a command|Escribe un comando/i;
  await card
    .locator('.status, pre')
    .filter({ hasText: failRe })
    .first()
    .waitFor({ timeout: 12000 });
}

async function runNanoLessonPractice(page, cmd) {
  await runPracticeInput(page, cmd);
  const good = page.locator('.practice-card .status').filter({ hasText: /Good —|Bien —/i });
  if (await good.isVisible({ timeout: 4000 }).catch(() => false)) {
    await runPracticeInput(page, cmd);
  }
  const save = page.getByRole('button', { name: /Save \(Ctrl\+O\)|Guardar \(Ctrl\+O\)/i });
  if (await save.isVisible({ timeout: 5000 }).catch(() => false)) {
    await save.click();
  }
  await expectPracticeSuccess(page);
}

async function runLessonPractice(page, lesson, cmd) {
  if (lessonUsesNano(cmd)) {
    await runNanoLessonPractice(page, cmd);
    return;
  }
  const stages = lesson.practice?.fadedStages;
  // Faded stages apply to string-mode practice only; shell labs grade in one shot.
  const count =
    CAPSTONE_LABS[lesson.id] || lessonUsesShell(lesson.id) ? 1 : stages?.length || 1;
  for (let i = 0; i < count; i += 1) {
    await runPracticeInput(page, cmd);
    if (i < count - 1) {
      await page
        .locator('.practice-card .status')
        .filter({ hasText: /Good —|Bien —/i })
        .waitFor({ timeout: 12000 });
    }
  }
  await expectPracticeSuccess(page);
}

async function runCapstone(page, lessonId, commands) {
  await page.locator('.practice-card .dim-line').first().waitFor({ timeout: 15000 });
  for (let i = 0; i < commands.length; i += 1) {
    const cmd = commands[i];
    if (!cmd) continue;
    const stepLine = page.locator('.practice-card .dim-line').first();
    const stepBefore = (await stepLine.textContent().catch(() => '')) || '';
    await runPracticeInput(page, cmd);
    const last = i >= commands.length - 1;
    if (last) {
      await expectPracticeSuccess(page);
    } else {
      const nextStepTag = `${i + 2}/`;
      try {
        await page.waitForFunction(
          ({ prev, tag }) => {
            const t = document.querySelector('.practice-card .dim-line')?.textContent || '';
            return t !== prev && t.includes(tag);
          },
          { prev: stepBefore, tag: nextStepTag },
          { timeout: 20000 },
        );
      } catch {
        const card = page.locator('.practice-card').first();
        await card.getByRole('button', { name: RUN_BTN_RE }).click();
        await page.waitForFunction(
          ({ prev, tag }) => {
            const t = document.querySelector('.practice-card .dim-line')?.textContent || '';
            return t !== prev && t.includes(tag);
          },
          { prev: stepBefore, tag: nextStepTag },
          { timeout: 12000 },
        );
      }
    }
  }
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
  await armBootSkip(page);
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
          await seedLesson(page, lesson, lang);
          await runPracticeInput(page, '__terminal_forge_wrong__');
          await expectPracticeFailure(page);
          await seedLesson(page, lesson, lang);
          const steps = capstoneStepCommandsForLesson(lesson.id);
          if (steps.length) {
            await runCapstone(page, lesson.id, steps);
          } else {
            await runLessonPractice(page, lesson, cmd);
          }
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
      void mission;
    }
  } finally {
    await browser.close();
    stopPreview(child);
  }
  if (failed) process.exit(1);
  console.log(`e2e all lessons ok (${LESSONS.length} lessons, langs: ${langs.join(',')})`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});