import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import net from 'node:net';

const HOST = '127.0.0.1';
const START_PORT = 4175;
const TARGET_LANG = process.env.SMOKE_LANG === 'es' ? 'es' : 'en';

function runCommand(commandLine, opts = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(commandLine, {
      shell: true,
      stdio: 'inherit',
      ...opts,
    });
    child.on('error', reject);
    child.on('exit', (code) => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(`${commandLine} failed with exit code ${code}`));
      }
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
  return spawn(`npm run preview -- --host ${HOST} --port ${port}`, {
    shell: true,
    stdio: 'inherit',
  });
}

async function runBrowserChecks(baseUrl) {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  await page.goto(baseUrl, { waitUntil: 'domcontentloaded' });

  if (TARGET_LANG === 'es') {
    await page.locator('.onboard-card').getByRole('button', { name: 'Español' }).click();
  }

  const startButton = page.getByRole('button', { name: /Start learning|Empezar a aprender/i });
  await startButton.click();

  await page.getByRole('heading', { name: 'Terminal Forge' }).waitFor({ timeout: 10000 });

  if (TARGET_LANG === 'es') {
    await page.getByText('Primeros 5 minutos').waitFor({ timeout: 10000 });
    await page.getByText('Niveles ganados').waitFor({ timeout: 10000 });
    await page.getByRole('tab', { name: 'Lecciones' }).waitFor({ timeout: 10000 });
    await page.getByRole('tab', { name: 'Índice de símbolos' }).waitFor({ timeout: 10000 });
  } else {
    await page.getByText('First 5 minutes').waitFor({ timeout: 10000 });
    await page.getByText('Earned levels').waitFor({ timeout: 10000 });
    await page.getByRole('tab', { name: 'Lessons' }).waitFor({ timeout: 10000 });
    await page.getByRole('tab', { name: 'Symbol index' }).waitFor({ timeout: 10000 });
  }

  const defsSelect = page.locator('select.defs');
  await defsSelect.selectOption('full');

  // Wrong-destination guard: PowerShell must open its own card, never backslash.
  const powerShell = page.getByRole('button', { name: 'PowerShell' }).first();
  await powerShell.click();
  const bubble = page.locator('.term-bubble').first();
  await bubble.waitFor({ timeout: 10000 });
  const bubbleText = (await bubble.innerText()).toLowerCase();
  if (bubbleText.includes('backslash') || bubbleText.includes('\\ often') || bubbleText.includes('escape')) {
    throw new Error(`PowerShell bubble showed wrong definition: ${bubbleText}`);
  }
  if (!bubbleText.includes('powershell') && !bubbleText.includes('windows')) {
    throw new Error(`PowerShell bubble missing PowerShell meaning: ${bubbleText}`);
  }
  await bubble.getByRole('button', { name: /Open full card|Abrir ficha completa|Open in Symbol|Abrir en/i }).click();
  await page.getByRole('heading', { name: 'PowerShell' }).first().waitFor({ timeout: 10000 });
  const detail = await page.locator('.symbol-detail').innerText();
  if (/backslash|\\\\ often separates/i.test(detail)) {
    throw new Error('PowerShell Symbol Index jump landed on backslash card');
  }
  await page.getByRole('tab', { name: TARGET_LANG === 'es' ? 'Lecciones' : 'Lessons' }).click();

  const firstTermLink = page.locator('button.term-link').first();
  await firstTermLink.click();
  await page.locator('.term-bubble').first().waitFor({ timeout: 10000 });
  await page.keyboard.press('Escape');
  await page.locator('.term-bubble').first().waitFor({ state: 'hidden', timeout: 10000 });

  const quickPathBtn = page.getByRole('button', {
    name:
      TARGET_LANG === 'es'
        ? /Iniciar ruta rápida|Continuar ruta rápida/i
        : /Start quick path|Continue quick path/i,
  });
  await quickPathBtn.click();
  await page
    .getByRole('heading', {
      name: TARGET_LANG === 'es' ? 'Leer la línea que espera' : 'Reading the waiting line',
    })
    .waitFor({ timeout: 10000 });

  await page.getByRole('tab', { name: TARGET_LANG === 'es' ? 'Índice de símbolos' : 'Symbol index' }).click();
  await page
    .getByRole('heading', { name: TARGET_LANG === 'es' ? 'Índice de símbolos' : 'Symbol index' })
    .first()
    .waitFor({ timeout: 10000 });

  await page.getByRole('tab', { name: TARGET_LANG === 'es' ? 'Lecciones' : 'Lessons' }).click();
  await page
    .getByRole('heading', { name: TARGET_LANG === 'es' ? 'Fundamentos de terminal' : 'Terminal Foundations' })
    .waitFor({ timeout: 10000 });

  await browser.close();
}

async function main() {
  await runCommand('npm run build');
  const port = await getAvailablePort(START_PORT);
  const baseUrl = `http://${HOST}:${port}/`;

  const preview = startPreview(port);
  let previewClosed = false;
  preview.on('exit', () => {
    previewClosed = true;
  });

  try {
    await waitForPreview(baseUrl);
    await runBrowserChecks(baseUrl);
    console.log(`\nSmoke test passed (${TARGET_LANG}): core learning UX behaves correctly.`);
  } finally {
    if (!previewClosed) {
      preview.kill('SIGTERM');
    }
  }
}

main().catch((err) => {
  console.error('\nSmoke test failed.');
  console.error(err);
  process.exit(1);
});
