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
  return spawn(`npm run preview -- --host ${HOST} --port ${port}`, {
    shell: true,
    stdio: 'inherit',
  });
}

async function completeLessonEitherOrder(page, lessonHeading) {
  await page
    .getByRole('heading', { name: lessonHeading })
    .waitFor({ timeout: 15000 });

  async function runPractice() {
    const input = page.locator('.practice-card input').first();
    await input.fill('whoami');
    await page.locator('.practice-card').getByRole('button', { name: /Run|Ejecutar/i }).click();
    await page.getByText(/Correct|Correcto/i).first().waitFor({ timeout: 10000 });
  }

  async function passCheck() {
    const choices = page.locator('.lesson-apply .choice, .card .choice');
    const count = await choices.count();
    for (let i = 0; i < count; i += 1) {
      // eslint-disable-next-line no-await-in-loop
      await choices.nth(i).click();
      // eslint-disable-next-line no-await-in-loop
      const msg = await page.locator('.check-msg').innerText().catch(() => '');
      if (/knowledge check passed|comprobación superada/i.test(msg)) return;
    }
    throw new Error('Could not pass knowledge check');
  }

  async function markDone() {
    await page.locator('.practice-card').getByRole('button', { name: /Mark complete|Marcar completada/i }).click();
    await page.getByText(/Lesson completed|Lección completada/i).first().waitFor({ timeout: 10000 });
  }

  // Order A: practice then check
  await runPractice();
  await passCheck();
  await markDone();

  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: /Start learning|Empezar a aprender/i }).click();
  await page.getByRole('button', { name: /Start quick path|Iniciar ruta rápida/i }).click();
  await page.getByRole('heading', { name: lessonHeading }).waitFor({ timeout: 15000 });

  // Order B: check then practice
  await passCheck();
  await runPractice();
  await markDone();
}

async function openHubTool(page, exactName) {
  await page.locator('.hub-tools').getByRole('button', { name: exactName, exact: true }).click();
  await page.getByRole('button', { name: /Home|Inicio/i }).first().waitFor({ timeout: 10000 });
}

async function runBrowserChecks(baseUrl) {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  await page.goto(baseUrl, { waitUntil: 'domcontentloaded' });

  if (TARGET_LANG === 'es') {
    await page.locator('.onboard-card').getByRole('button', { name: 'Español' }).click();
  }

  await page.getByRole('button', { name: /Start learning|Empezar a aprender/i }).click();
  await page.getByRole('heading', { name: 'Terminal Forge' }).waitFor({ timeout: 10000 });

  if (TARGET_LANG === 'es') {
    await page.getByRole('heading', { name: 'Elige una disciplina' }).waitFor({ timeout: 10000 });
    await page.getByText('Tu progreso').waitFor({ timeout: 10000 });
    await page.getByText('XP ganados').waitFor({ timeout: 10000 });
  } else {
    await page.getByRole('heading', { name: 'Choose a discipline' }).waitFor({ timeout: 10000 });
    await page.getByText('Your progress').waitFor({ timeout: 10000 });
    await page.getByText('XP earned').waitFor({ timeout: 10000 });
  }

  const quickPathBtn = page.getByRole('button', {
    name: TARGET_LANG === 'es' ? /Iniciar ruta rápida|Continuar ruta rápida/i : /Start quick path|Continue quick path/i,
  });
  await quickPathBtn.click();

  const lessonHeading = TARGET_LANG === 'es' ? 'Leer la línea que espera' : 'Reading the waiting line';
  await completeLessonEitherOrder(page, lessonHeading);

  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: /Start learning|Empezar a aprender/i }).click();

  const toolLabels =
    TARGET_LANG === 'es'
      ? ['Desafíos', 'Diagnóstico', 'Proyectos', 'Evaluaciones', 'Recuperación']
      : ['Challenges', 'Troubleshooting', 'Projects', 'Assessments', 'Recovery'];

  for (const name of toolLabels) {
    // eslint-disable-next-line no-await-in-loop
    await openHubTool(page, name);
    // eslint-disable-next-line no-await-in-loop
    await page.getByRole('button', { name: /Home|Inicio/i }).click();
  }

  await page.locator('.hub-tools').getByRole('button', {
    name: TARGET_LANG === 'es' ? 'Referencia de comandos' : 'Command reference',
    exact: true,
  }).click();
  await page.getByPlaceholder(/Search a command|Busca un comando/i).waitFor({ timeout: 10000 });
  await page.getByRole('button', { name: /Home|Inicio/i }).click();

  await page.locator('.hub-tools').getByRole('button', {
    name: TARGET_LANG === 'es' ? 'Índice de símbolos' : 'Symbol index',
    exact: true,
  }).click();
  await page.getByPlaceholder(/Search a mark|Busca una marca/i).waitFor({ timeout: 10000 });
  await page.getByRole('button', { name: /Home|Inicio/i }).click();

  // Persistence: open track, reload, still on track
  await quickPathBtn.click();
  await page.getByRole('heading', { name: lessonHeading }).waitFor({ timeout: 10000 });
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.getByRole('heading', { name: lessonHeading }).waitFor({ timeout: 10000 });

  await browser.close();
}

async function main() {
  await runCommand('npm run build');
  const port = await getAvailablePort(START_PORT);
  const baseUrl = `http://${HOST}:${port}/`;
  const child = startPreview(port);
  try {
    await waitForPreview(baseUrl);
    await runBrowserChecks(baseUrl);
    console.log('smoke ok');
  } finally {
    child.kill('SIGTERM');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});