import { chromium } from 'playwright';
import { spawn, execSync } from 'node:child_process';
import net from 'node:net';
import { LESSONS } from '../src/data/curriculum.js';
import {
  assertBuildStamp,
  assertFlagshipHub,
  assertNoLegacyHubChrome,
} from './audit-flagship-dom.mjs';

const CHALLENGE_CMDS = [
  ...new Set(
    LESSONS.flatMap((l) =>
      (l.practice?.accept || []).map((a) => (typeof a === 'string' ? a : a.cmd)).filter(Boolean),
    ),
  ),
];

const HOST = '127.0.0.1';
const START_PORT = 4175;

const langArg = process.argv.find((a) => a.startsWith('--lang='));
const TARGET_LANG =
  langArg?.split('=')[1] === 'es' || process.env.SMOKE_LANG === 'es' ? 'es' : 'en';

const TOOL_LABELS =
  TARGET_LANG === 'es'
    ? ['Desafíos', 'Diagnóstico', 'Proyectos', 'Evaluaciones', 'Recuperación']
    : ['Challenges', 'Troubleshooting', 'Projects', 'Assessments', 'Recovery'];

const LESSON_HEADING =
  TARGET_LANG === 'es' ? 'Leer la línea que espera' : 'Reading the waiting line';

const BOOT_SESSION_KEY = 'terminal-forge-boot-v1';

async function armBootSkip(page) {
  await page.addInitScript((key) => {
    try {
      sessionStorage.setItem(key, '1');
    } catch {
      /* */
    }
    window.__TF_SMOKE__ = true;
    const root = document.documentElement;
    if (root && root.classList) root.classList.add('tf-smoke');
  }, BOOT_SESSION_KEY);
}

async function skipBootOverlay(page) {
  const skip = page.locator('.boot-skip, .boot-sequence');
  if (await skip.first().isVisible().catch(() => false)) {
    await page.locator('.boot-skip').click({ timeout: 2000 }).catch(() => page.keyboard.press('Escape'));
    await page.locator('.boot-sequence').waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
  }
}

function runCommand(commandLine, opts = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(commandLine, {
      shell: true,
      stdio: 'inherit',
      ...opts,
    });
    child.on('error', reject);
    child.on('exit', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${commandLine} failed with exit code ${code}`));
    });
  });
}

async function waitForPreview(url, timeoutMs = 30000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // keep waiting
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`Preview server did not become ready at ${url}`);
}

async function getAvailablePort(startPort) {
  function canListen(port) {
    return new Promise((resolve) => {
      const server = net.createServer();
      server.unref();
      server.on('error', () => resolve(false));
      server.listen(port, HOST, () => {
        server.close(() => resolve(true));
      });
    });
  }
  let port = startPort;
  while (port < startPort + 100) {
    // eslint-disable-next-line no-await-in-loop
    const free = await canListen(port);
    if (free) return port;
    port += 1;
  }
  throw new Error('Could not find an available preview port.');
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
    if (process.platform === 'win32') {
      execSync(`taskkill /pid ${child.pid} /T /F`, { stdio: 'ignore' });
    } else {
      try {
        process.kill(-child.pid, 'SIGKILL');
      } catch {
        child.kill('SIGKILL');
      }
    }
  } catch {
    try {
      child.kill('SIGKILL');
    } catch {
      /* */
    }
  }
}

async function pickSpanishIfNeeded(page) {
  if (TARGET_LANG !== 'es') return;
  const esBtn = page.locator('.onboard-card').getByRole('button', { name: 'Español' });
  if (await esBtn.isVisible().catch(() => false)) {
    await esBtn.click();
  }
}

async function startFromOnboarding(page) {
  await pickSpanishIfNeeded(page);
  await page.getByRole('button', { name: /Start learning|Empezar a aprender/i }).click();
}

async function assertLessonFastTyping(page, text) {
  const input = page.locator('.practice-card input').first();
  await input.waitFor({ state: 'visible', timeout: 10000 });
  await input.fill(text);
  const value = await input.inputValue();
  if (value !== text) {
    throw new Error(`Lesson lab fill mismatch: expected "${text}", got "${value}"`);
  }
}

async function completeLessonEitherOrder(page) {
  await page.getByRole('heading', { name: LESSON_HEADING }).waitFor({ timeout: 15000 });
  console.log('[smoke] lesson heading visible');
  await assertLessonFastTyping(page, 'whoami');

  async function runPractice() {
    const input = page.locator('.practice-card input').first();
    await input.fill('whoami');
    await input.press('Enter');
    await page.locator('.practice-card .status').filter({ hasText: /Correct|Correcto/i }).waitFor({ timeout: 10000 });
  }

  async function passCheck() {
    const choices = page.locator('.command-deck-grid .choices button.choice');
    await choices.first().waitFor({ state: 'visible', timeout: 10000 });
    const count = await choices.count();
    if (!count) throw new Error('No knowledge-check choices found');
    const passedRe = /knowledge check passed|check passed\.|comprobación superada/i;
    const passMsg = page.locator('.command-deck-grid .check-msg');
    for (let i = 0; i < count; i += 1) {
      // eslint-disable-next-line no-await-in-loop
      await choices.nth(i).scrollIntoViewIfNeeded();
      // eslint-disable-next-line no-await-in-loop
      await choices.nth(i).click();
      // eslint-disable-next-line no-await-in-loop
      try {
        await passMsg.filter({ hasText: passedRe }).waitFor({
          timeout: 3000,
        });
        return;
      } catch {
        /* try next choice */
      }
    }
    throw new Error('Could not pass knowledge check');
  }

  async function markDone() {
    await page.locator('.practice-card').getByRole('button', { name: /Mark complete|Marcar completada/i }).click();
    await page.getByText(/Lesson completed|Lección completada/i).first().waitFor({ timeout: 10000 });
  }

  console.log('[smoke] practice pass 1');
  await runPractice();
  await passCheck();
  await markDone();
  console.log('[smoke] markDone pass 1');

  await page.evaluate(() => localStorage.clear());
  await armBootSkip(page);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await skipBootOverlay(page);
  await startFromOnboarding(page);
  await page
    .getByRole('button', {
      name:
        TARGET_LANG === 'es'
          ? /Iniciar ruta rápida|Continuar ruta rápida/i
          : /Start quick path|Continue quick path/i,
    })
    .click();
  await page.getByRole('heading', { name: LESSON_HEADING }).waitFor({ timeout: 15000 });

  await passCheck();
  await runPractice();
  await markDone();
}

async function clickToolBack(page) {
  const back = page
    .locator(
      'header.track-bar button.back-btn, header.track-bar .back-btn, button.campaign-stage-back, button.campaign-back-btn',
    )
    .first();
  await back.click();
}

async function goToolHome(page) {
  await clickToolBack(page);
}

async function openKitDeck(page) {
  const hubTools = page.locator('.hub-tools');
  if (await hubTools.isVisible().catch(() => false)) return;
  const kitBtn = page.locator('.nav-rail').getByRole('button', {
    name: TARGET_LANG === 'es' ? /Herramientas/i : /^Tools$/i,
  });
  await kitBtn.click();
  await hubTools.waitFor({ state: 'visible', timeout: 10000 });
}

async function openHubTool(page, exactName) {
  await openKitDeck(page);
  const hubTools = page.locator('.hub-tools');
  await hubTools.scrollIntoViewIfNeeded();
  await hubTools.getByRole('button', { name: exactName, exact: true }).click();
  await page
    .locator('header.track-bar button.back-btn, header.track-bar .back-btn')
    .first()
    .waitFor({ timeout: 10000 });
}

async function playChallenges(page) {
  const start = page.getByRole('button', { name: /Start round|Empezar ronda/i });
  await start.click();
  const active = page.locator('.challenge-active');
  await active.waitFor({ timeout: 10000 });
  const lessonId = await active.getAttribute('data-lesson-id');
  const kind = await active.getAttribute('data-challenge-kind');
  let accepts = [];
  if (kind === 'bandit') {
    const { BANDIT_LADDER } = await import('../src/data/banditLadder.js');
    const level = Number.parseInt(String(lessonId || '').replace('bandit-', ''), 10) || 1;
    const bandit = BANDIT_LADDER.find((l) => l.level === level) || BANDIT_LADDER[0];
    accepts = (bandit.practice?.accept || []).map((a) => (typeof a === 'string' ? a : a.cmd));
  } else {
    const lesson = LESSONS.find((l) => l.id === lessonId);
    accepts = (lesson?.practice?.accept || []).map((a) => (typeof a === 'string' ? a : a.cmd));
  }
  if (!accepts.length) accepts = CHALLENGE_CMDS.slice(0, 12);
  const input = active.locator('input').first();
  const runBtn = active.locator('.btn.primary');
  const status = active.locator('.status');
  const passStatus = /Correct|Correcto|siguiente|next|listo/i;
  for (let attempt = 0; attempt < accepts.length; attempt += 1) {
    const cmd = accepts[attempt];
    if (!cmd) continue;
    // eslint-disable-next-line no-await-in-loop
    await input.fill(cmd);
    // eslint-disable-next-line no-await-in-loop
    await runBtn.click();
    // eslint-disable-next-line no-await-in-loop
    try {
      await status.filter({ hasText: passStatus }).waitFor({ timeout: 2000 });
      return;
    } catch {
      /* try next accept */
    }
  }
  throw new Error(`Challenges mode: could not score drill for ${lessonId}`);
}

async function playTroubleshooting(page) {
  await page
    .locator('.mode-card-stack')
    .first()
    .getByRole('button', { name: /Open scenario|Abrir escenario/i })
    .click();
  const termInput = page.locator('.mission-lab-term input');
  await termInput.waitFor({ timeout: 10000 });
  await termInput.fill('pwd');
  await page.keyboard.press('Enter');
  await page.locator('.mission-lab pre.gym-line').first().waitFor({ timeout: 10000 });
  await page.getByRole('button', { name: /Pick a scenario|Elige un escenario/i }).click();
  await page.locator('.mode-card-grid').waitFor({ timeout: 10000 });
}

async function playProjects(page) {
  const input = page.locator('.mode-panel .prompt input').first();
  await input.fill('mkdir notes');
  await page.locator('.mode-panel .btn.primary').click();
  await page.getByText(/Step complete|Paso completo/i).waitFor({ timeout: 10000 });
}

async function playAssessments(page) {
  const first = page.locator('.assessment-q').first();
  await first.waitFor({ timeout: 10000 });
  await first.locator('.choice').first().click();
  await first.locator('.choice.picked').waitFor({ timeout: 5000 });
}

async function playRecovery(page) {
  await page.locator('.mode-page').waitFor({ timeout: 10000 });
  const openLesson = page
    .locator('.recovery-list')
    .getByRole('button', { name: /Open lesson|Abrir lección/i })
    .first();
  if (await openLesson.isVisible().catch(() => false)) {
    await openLesson.click();
    await page.getByRole('heading', { level: 3 }).first().waitFor({ timeout: 10000 });
    await clickToolBack(page);
    await page.locator('.mode-page').waitFor({ timeout: 10000 });
    return;
  }
  await page.getByText(/Nothing to recover|Nada que recuperar|Resume lessons|Retomar lecciones/i).waitFor({
    timeout: 10000,
  });
}

const MODE_PLAYERS = {
  Challenges: playChallenges,
  Desafíos: playChallenges,
  Troubleshooting: playTroubleshooting,
  Diagnóstico: playTroubleshooting,
  Projects: playProjects,
  Proyectos: playProjects,
  Assessments: playAssessments,
  Evaluaciones: playAssessments,
  Recovery: playRecovery,
  Recuperación: playRecovery,
};

async function dumpSmokeDebug(page, label) {
  try {
    console.error(`[smoke debug] ${label}`);
    console.error('[smoke debug] url:', page.url());
    const text = await page.locator('body').innerText();
    console.error('[smoke debug] body:', text.slice(0, 4000));
    await page.screenshot({ path: 'smoke-fail.png', fullPage: true });
    console.error('[smoke debug] wrote smoke-fail.png');
  } catch (e) {
    console.error('[smoke debug] dump failed:', e);
  }
}

async function runBrowserChecks(baseUrl) {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  page.on('pageerror', (err) => console.error('[smoke pageerror]', err));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  try {
  await armBootSkip(page);

  console.log('[smoke] goto', baseUrl);
  await page.goto(baseUrl, { waitUntil: 'domcontentloaded' });
  await skipBootOverlay(page);
  await startFromOnboarding(page);
  console.log('[smoke] onboarded');
  await page.locator('.surface-hub, .hub-main').first().waitFor({ timeout: 15000 });
  await page.locator('.flagship-titlebar__brand').waitFor({ timeout: 10000 });

  const hubHeading = TARGET_LANG === 'es' ? /Centro de mando/i : /Command Center/i;
  await page.getByRole('heading', { name: hubHeading }).waitFor({ timeout: 10000 });

  await assertNoLegacyHubChrome(page);
  const expectedSha = process.env.GITHUB_SHA?.slice(0, 7) || '';
  await assertBuildStamp(page, { expectedSha: expectedSha || undefined });
  await assertFlagshipHub(page);

  const hubStats = page.locator('.hub-hero-stats, .command-stat-pills');
  await hubStats.waitFor({ state: 'visible', timeout: 10000 });
  await hubStats.getByText(/%/).first().waitFor({ timeout: 10000 });
  await hubStats.getByText(/XP/i).first().waitFor({ timeout: 10000 });

  const quickPathBtn = page.getByRole('button', {
    name:
      TARGET_LANG === 'es'
        ? /Iniciar ruta rápida|Continuar ruta rápida/i
        : /Start quick path|Continue quick path/i,
  });
  await quickPathBtn.click();
  console.log('[smoke] quick path — lesson flow');
  await completeLessonEitherOrder(page);
  console.log('[smoke] lesson flow ok');

  await page.evaluate(() => localStorage.clear());
  await armBootSkip(page);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await skipBootOverlay(page);
  await startFromOnboarding(page);

  for (const name of TOOL_LABELS) {
    const play = MODE_PLAYERS[name];
    // eslint-disable-next-line no-await-in-loop
    console.log('[smoke] hub tool', name);
    // eslint-disable-next-line no-await-in-loop
    await openHubTool(page, name);
    // eslint-disable-next-line no-await-in-loop
    await play(page);
    // eslint-disable-next-line no-await-in-loop
    await goToolHome(page);
    // eslint-disable-next-line no-await-in-loop
    console.log('[smoke] hub tool done', name);
  }

  await openKitDeck(page);
  await page
    .locator('.hub-tools')
    .getByRole('button', {
      name: TARGET_LANG === 'es' ? 'Referencia de comandos' : 'Command reference',
      exact: true,
    })
    .click();
  await page.locator('.reference-search').waitFor({ timeout: 10000 });
  await goToolHome(page);

  await openKitDeck(page);
  await page
    .locator('.hub-tools')
    .getByRole('button', {
      name: TARGET_LANG === 'es' ? 'Índice de símbolos' : 'Symbol index',
      exact: true,
    })
    .click();
  await page.locator('.symbol-search').first().waitFor({ timeout: 10000 });
  await goToolHome(page);

  await page.getByRole('button', {
    name:
      TARGET_LANG === 'es'
        ? /Iniciar ruta rápida|Continuar ruta rápida/i
        : /Start quick path|Continue quick path/i,
  }).click();
  await page.getByRole('heading', { name: LESSON_HEADING }).waitFor({ timeout: 10000 });
  console.log('[smoke] persistence pre-check');
  await page.waitForFunction(
    () => {
      try {
        const raw = localStorage.getItem('terminal-forge-state-v2');
        if (!raw) return false;
        const s = JSON.parse(raw);
        return s.surface === 'track' && s.lessonId;
      } catch {
        return false;
      }
    },
    undefined,
    { timeout: 15000 },
  );
  await armBootSkip(page);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await skipBootOverlay(page);
  await page.getByRole('heading', { name: LESSON_HEADING }).waitFor({ timeout: 10000 });
  console.log('[smoke] persistence reload ok');
  } catch (err) {
    await dumpSmokeDebug(page, err?.message || String(err));
    throw err;
  } finally {
    await Promise.race([
      browser.close(),
      new Promise((_, rej) => setTimeout(() => rej(new Error('browser.close timeout')), 8000)),
    ]).catch(() => browser.close());
  }
}

async function main() {
  await runCommand('npm run build');
  const port = await getAvailablePort(START_PORT);
  const baseUrl = `http://${HOST}:${port}/`;
  const child = startPreview(port);
  let exitCode = 0;
  try {
    await waitForPreview(baseUrl);
    await runBrowserChecks(baseUrl);
    console.log(`smoke ok (${TARGET_LANG})`);
  } catch (err) {
    console.error(err);
    exitCode = 1;
  } finally {
    stopPreview(child);
    process.exit(exitCode);
  }
}

main();