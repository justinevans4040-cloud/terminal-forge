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

async function shot(page, name) {
  const file = path.join(OUT, name);
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.screenshot({ path: file, fullPage: false });
  console.log('saved', file);
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const port = await getAvailablePort(START_PORT);
  const base = `http://${HOST}:${port}/`;
  const child = spawn(`npm run preview -- --host ${HOST} --port ${port}`, { shell: true, stdio: 'inherit' });
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto(base, { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: /Start learning/i }).click();
  await shot(page, '01-hub.png');
  await browser.close();
  child.kill('SIGTERM');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});