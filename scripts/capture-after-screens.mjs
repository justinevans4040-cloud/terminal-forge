/**
 * Capture 1280x800 AFTER screenshots for PR (run after npm run build && preview).
 */
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import net from 'node:net';
import path from 'node:path';
import fs from 'node:fs';

const HOST = '127.0.0.1';
const START_PORT = 4185;
const OUT = path.join('redesign', 'terminal-forge', 'after');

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

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const port = await getAvailablePort(START_PORT);
  const base = `http://${HOST}:${port}/`;
  const child = spawn(`npm run preview -- --host ${HOST} --port ${port}`, {
    shell: true,
    stdio: 'pipe',
  });
  await waitForPreview(base);

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1280, height: 800 });

  await page.emulateMedia({ reducedMotion: 'reduce' });

  await page.goto(base, { waitUntil: 'domcontentloaded' });
  await shot(page, '00-onboarding.png');
  await focusShot(page, page.locator('.onboard-card .btn.start'), '01-onboarding-focus.png');

  await page.getByRole('button', { name: /Start learning/i }).click();
  await page.getByRole('heading', { name: 'Terminal Forge' }).waitFor({ timeout: 10000 });
  await shot(page, '02-hub.png');
  await focusShot(
    page,
    page.getByRole('button', { name: /Start quick path|Continue quick path/i }),
    '02b-hub-focus.png',
  );

  await page.getByRole('button', { name: /Start quick path|Continue quick path/i }).click();
  await page.getByRole('heading', { name: /Reading the waiting line/i }).waitFor({ timeout: 10000 });
  await shot(page, '03-lesson-top.png');
  await focusShot(page, page.locator('.tabs .tab').first(), '03b-lesson-tab-focus.png');
  await page.locator('.practice-card').scrollIntoViewIfNeeded();
  await shot(page, '04-lesson-lab.png');

  await page.locator('header.track-bar button.back-btn').click();
  await page.getByRole('heading', { name: /Choose a discipline/i }).waitFor({ timeout: 10000 });

  const tools = ['Challenges', 'Troubleshooting', 'Projects', 'Assessments', 'Recovery'];
  let i = 10;
  for (const label of tools) {
    await page.locator('.hub-tools').getByRole('button', { name: label, exact: true }).click();
    await page.locator('header.track-bar button.back-btn').waitFor({ timeout: 10000 });
    await shot(page, `${i}-tool-${label.toLowerCase()}.png`);
    i += 1;
    await page.locator('header.track-bar button.back-btn').click();
  }

  await page.locator('.hub-tools').getByRole('button', { name: 'Command reference', exact: true }).click();
  await shot(page, '16-command-reference.png');
  await page.locator('header.track-bar button.back-btn').click();

  await page.locator('.hub-tools').getByRole('button', { name: 'Symbol index', exact: true }).click();
  await shot(page, '17-symbol-index.png');
  await page.locator('header.track-bar button.back-btn').click();

  await page.getByRole('button', { name: /Enter operator gym/i }).click();
  await page.getByRole('button', { name: /Enter the machine/i }).click();
  await shot(page, '18-gym-terminal.png');
  await page.getByRole('button', { name: /Hub|Home/i }).first().click();

  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.locator('.hub-tools').getByRole('button', { name: 'Symbol index', exact: true }).click();
  await focusShot(page, page.locator('.symbol-search').first(), '19-keyboard-focus-symbol.png');
  await page.locator('header.track-bar button.back-btn').click();

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await shot(page, '20-reduced-motion-hub.png');

  await page.setViewportSize({ width: 420, height: 800 });
  await shot(page, '21-layout-420.png', true);

  await browser.close();
  child.kill('SIGTERM');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});