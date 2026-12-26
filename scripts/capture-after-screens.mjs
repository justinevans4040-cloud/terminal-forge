/**
 * Capture 1280x800 AFTER screenshots for PR (run after npm run build && preview).
 */
import { chromium } from 'playwright';
import { bankQuestionsForTrack } from '../src/data/assessmentBanks.js';
import { shuffledCheck } from '../src/utils/checkShuffle.js';
import { spawn, execSync } from 'node:child_process';
import net from 'node:net';
import path from 'node:path';
import fs from 'node:fs';

const HOST = '127.0.0.1';
const START_PORT = 4185;
const OUT = path.join('redesign', 'terminal-forge', 'after');
const TOOL_BACK_SEL =
  'header.track-bar button.back-btn, header.track-bar .back-btn, button.campaign-stage-back, button.campaign-back-btn';

let previewChild = null;
let browser = null;

async function openKitDeck(page) {
  const hubTools = page.locator('.hub-tools');
  if (await hubTools.isVisible().catch(() => false)) return;
  await page.locator('.nav-rail').getByRole('button', { name: /^Tools$/i }).click();
  await hubTools.waitFor({ state: 'visible', timeout: 10000 });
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
  for (let port = startPort; port < startPort + 50; port += 1) {
    const ok = await new Promise((resolve) => {
      const server = net.createServer();
      server.unref();
      server.on('error', () => resolve(false));
      server.listen(port, HOST, () => server.close(() => resolve(true)));
    });
    if (ok) return port;
  }
  throw new Error('no port');
}

function startPreview(port) {
  const isWin = process.platform === 'win32';
  previewChild = spawn(`npm run preview -- --host ${HOST} --port ${port}`, {
    shell: true,
    stdio: 'ignore',
    detached: !isWin,
  });
  return previewChild;
}

function stopPreview() {
  const child = previewChild;
  previewChild = null;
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
      /* already dead */
    }
  }
}

async function closeBrowser() {
  const b = browser;
  browser = null;
  if (!b) return;
  try {
    await Promise.race([
      b.close(),
      new Promise((_, reject) => {
        setTimeout(() => reject(new Error('browser.close timeout')), 8000);
      }),
    ]);
  } catch {
    try {
      await b.close();
    } catch {
      /* force exit below */
    }
  }
}

async function shot(page, name, fullPage = false) {
  const file = path.join(OUT, name);
  await page.screenshot({ path: file, fullPage });
  console.log('saved', file);
}

async function focusShot(page, locator, filename) {
  await locator.focus();
  await page.waitForTimeout(120);
  await shot(page, filename);
}

async function clickToolBack(page) {
  await page.locator(TOOL_BACK_SEL).first().click();
}

async function runCapture() {
  fs.mkdirSync(OUT, { recursive: true });
  const port = await getAvailablePort(START_PORT);
  const base = `http://${HOST}:${port}/`;
  startPreview(port);
  await waitForPreview(base);

  browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1280, height: 800 });

  await page.addInitScript(() => {
    try {
      sessionStorage.removeItem('terminal-forge-boot-v1');
    } catch {
      /* */
    }
  });

  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto(base, { waitUntil: 'domcontentloaded' });
  await page.locator('.boot-sequence').waitFor({ timeout: 8000 });
  await page.waitForTimeout(400);
  await shot(page, '00-boot-mid.png');
  await page.waitForTimeout(1200);
  await shot(page, '00-boot-late.png');
  await shot(page, '00-boot-sequence.png');
  await page.locator('.boot-skip').click({ timeout: 3000 }).catch(() => page.keyboard.press('Escape'));
  await page.locator('.boot-sequence').waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
  await shot(page, '00-onboarding.png');
  await focusShot(page, page.locator('.onboard-card .btn.start'), '01-onboarding-focus.png');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.getByRole('button', { name: /Start learning/i }).click();
  await page.getByRole('heading', { name: /Command Center|Mission board|Centro de mando|Tablero de misiones/i }).waitFor({
    timeout: 10000,
  });
  await shot(page, '02-hub-mission-board.png');
  await page.locator('.nav-rail').screenshot({ path: path.join(OUT, '02c-nav-rail.png') });
  console.log('saved', path.join(OUT, '02c-nav-rail.png'));
  await focusShot(page, page.locator('.nav-rail-item').first(), '02d-nav-rail-focus.png');
  await page.locator('.mission-continue--compact, .mission-continue--hero, .command-hero').first().screenshot({
    path: path.join(OUT, '02a-hub-hero-dither.png'),
  });
  console.log('saved', path.join(OUT, '02a-hub-hero-dither.png'));
  await focusShot(
    page,
    page.getByRole('button', { name: /Start quick path|Continue quick path/i }),
    '02b-hub-focus.png',
  );

  await page.getByRole('button', { name: /Start quick path|Continue quick path/i }).click();
  await page.getByRole('heading', { name: /Reading the waiting line/i }).waitFor({ timeout: 10000 });
  await shot(page, '03-lesson-top.png');
  await focusShot(page, page.locator('.command-deck-grid .practice-card input').first(), '03b-lesson-deck-focus.png');
  await page.locator('.practice-card').scrollIntoViewIfNeeded();
  await shot(page, '04-lesson-lab.png');

  await page.locator('.practice-card input').first().fill('whoami');
  await page.locator('.practice-card input').first().press('Enter');
  await page.locator('.practice-card .status').filter({ hasText: /Correct/i }).waitFor({ timeout: 10000 });
  const checkChoices = page.locator('.command-deck-grid .choices button.choice');
  const checkCount = await checkChoices.count();
  const passedRe = /check passed\.|knowledge check passed|comprobación superada/i;
  const passMsg = page.locator('.command-deck-grid .check-msg');
  let checkOk = false;
  for (let c = 0; c < checkCount; c += 1) {
    // eslint-disable-next-line no-await-in-loop
    await checkChoices.nth(c).click();
    // eslint-disable-next-line no-await-in-loop
    try {
      await passMsg.filter({ hasText: passedRe }).waitFor({ timeout: 2000 });
      checkOk = true;
      break;
    } catch {
      /* next choice */
    }
  }
  if (!checkOk) throw new Error('capture: could not pass lesson knowledge check');
  await page.locator('.practice-card').getByRole('button', { name: /Mark complete/i }).click();
  await page.locator('.ticket-toast').waitFor({ timeout: 5000 });
  await shot(page, '04d-ticket-lesson-complete.png');

  await page.locator(TOOL_BACK_SEL).click();
  await page.getByRole('heading', { name: /Command Center|Mission board|Centro de mando|Tablero de misiones/i }).waitFor({
    timeout: 10000,
  });

  await openKitDeck(page);
  const tools = ['Challenges', 'Troubleshooting', 'Projects', 'Assessments', 'Recovery'];
  let i = 10;
  for (const label of tools) {
    await openKitDeck(page);
    await page.locator('.hub-tools').getByRole('button', { name: label, exact: true }).click();
    await page.locator(TOOL_BACK_SEL).waitFor({ timeout: 10000 });
    if (label === 'Assessments') {
      await page.locator('.ticket-toast, .rubber-stamp').first().waitFor({ state: 'hidden', timeout: 3000 }).catch(() => {});
      const bank = bankQuestionsForTrack(1);
      const qs = page.locator('.assessment-panel .assessment-q');
      const n = await qs.count();
      for (let q = 0; q < n; q += 1) {
        const article = qs.nth(q);
        const qid = (await article.locator('h4').textContent())?.trim() || '';
        const item = bank.find((b) => (b.certId || b.id) === qid) || bank[q];
        const display = item
          ? shuffledCheck(item.certId || item.id, {
              question: item.question,
              choices: item.choices,
              answer: item.answer,
              explain: item.explain,
            })
          : { answer: 0 };
        const choice = article.locator('.choice').nth(display.answer);
        // eslint-disable-next-line no-await-in-loop
        await choice.scrollIntoViewIfNeeded();
        // eslint-disable-next-line no-await-in-loop
        await choice.evaluate((el) => el.click());
      }
      const submit = page.getByRole('button', { name: /Submit answers|Enviar respuestas/i });
      await submit.waitFor({ state: 'visible', timeout: 10000 });
      await page.waitForFunction(
        () => {
          const btn = [...document.querySelectorAll('button')].find((b) =>
            /Submit answers|Enviar respuestas/i.test(b.textContent || ''),
          );
          return btn && !btn.disabled;
        },
        { timeout: 15000 },
      );
      await submit.evaluate((el) => el.click());
      await page.locator('.assessment-results .rubber-stamp, .assessment-results h3').first().waitFor({ timeout: 15000 });
      await page.locator('.assessment-panel').screenshot({ path: path.join(OUT, `${i}-tool-assessments-stamp.png`) });
      console.log('saved', path.join(OUT, `${i}-tool-assessments-stamp.png`));
    }
    await shot(page, `${i}-tool-${label.toLowerCase()}.png`);
    i += 1;
    await page.locator(TOOL_BACK_SEL).click();
  }

  await openKitDeck(page);
  await page.locator('.hub-tools').getByRole('button', { name: 'Command reference', exact: true }).click();
  await shot(page, '16-command-reference.png');
  await page.locator(TOOL_BACK_SEL).click();

  await openKitDeck(page);
  await page.locator('.hub-tools').getByRole('button', { name: 'Symbol index', exact: true }).click();
  await shot(page, '17-symbol-index.png');
  await page.locator(TOOL_BACK_SEL).click();

  await page.evaluate(() => sessionStorage.setItem('terminal-forge-boot-v1', '1'));
  await page.locator('.nav-rail').getByRole('button', { name: /Operator gym|Gym del operador/i }).click();
  await page.getByRole('button', { name: /Enter the machine/i }).click();
  await shot(page, '18-gym-terminal.png');
  await page.getByRole('button', { name: /Hub|Home/i }).first().click();

  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await openKitDeck(page);
  await page.locator('.hub-tools').getByRole('button', { name: 'Symbol index', exact: true }).click();
  await focusShot(page, page.locator('.symbol-search').first(), '19-keyboard-focus-symbol.png');
  await page.locator(TOOL_BACK_SEL).click();

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await shot(page, '20-reduced-motion-hub.png');

  await page.setViewportSize({ width: 420, height: 800 });
  await shot(page, '21-layout-420.png', true);

  console.log('capture complete');
}

let exitCode = 0;
try {
  await runCapture();
} catch (err) {
  console.error(err);
  exitCode = 1;
} finally {
  await closeBrowser();
  stopPreview();
  process.exit(exitCode);
}