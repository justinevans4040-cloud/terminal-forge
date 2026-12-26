/**
 * Fail fast if flagship presentation markers are missing from the live DOM.
 * Used by motion audit + smoke after hub / map / lesson navigation.
 */

export async function assertBuildStamp(page, { expectedSha } = {}) {
  const el = page.locator('.flagship-titlebar [data-build-stamp], [data-build-stamp]').first();
  await el.waitFor({ state: 'visible', timeout: 15000 });
  const text = (await el.textContent())?.trim() || '';
  if (!text || text.length < 3) {
    throw new Error(`flagship-dom: build stamp empty (got "${text}")`);
  }
  if (expectedSha && text !== expectedSha) {
    throw new Error(`flagship-dom: build stamp "${text}" !== expected "${expectedSha}"`);
  }
  return text;
}

export async function assertFlagshipHub(page, { requireUnlockRail = true } = {}) {
  const required = [
    ['[data-build-stamp]', 'build stamp'],
    ['.command-center', 'command center'],
    ['.hub-hero-dither', 'hub motion layer'],
    ['[data-flagship="xp-ring"]', 'XP ring'],
    ['[data-flagship="streak-pill"]', 'streak pill'],
    ['.drill-card__pills .flagship-chip', 'drill stat pills'],
    ['.tier-banner', 'tier banners'],
  ];
  if (requireUnlockRail) {
    required.push(['.unlock-chip-rail[data-flagship="unlock-rail"]', 'unlock chip rail']);
  }
  for (const [sel, name] of required) {
    const loc = page.locator(sel).first();
    if (!(await loc.isVisible().catch(() => false))) {
      throw new Error(`flagship-dom hub: missing ${name} (${sel})`);
    }
  }
}

export async function assertFlagshipMap(page) {
  const required = [
    ['[data-build-stamp]', 'build stamp'],
    ['.campaign-map--flagship', 'flagship campaign map'],
    ['[data-flagship="boss-card"]', 'boss capstone card'],
    ['.route-marker__num', 'medallion numbers'],
    ['.campaign-route-line', 'SVG route line'],
    ['.lang-pill-control', 'language pill control'],
  ];
  for (const [sel, name] of required) {
    const loc = page.locator(sel).first();
    if (!(await loc.isVisible().catch(() => false))) {
      throw new Error(`flagship-dom map: missing ${name} (${sel})`);
    }
  }
}

export async function assertFlagshipLesson(page) {
  const required = [
    ['[data-build-stamp]', 'build stamp'],
    ['[data-flagship="crt-terminal"]', 'CRT terminal'],
    ['.lesson-tab-pills', 'lesson tabs'],
    ['.flagship-choice', 'flagship answer chips'],
  ];
  for (const [sel, name] of required) {
    const loc = page.locator(sel).first();
    if (!(await loc.isVisible().catch(() => false))) {
      throw new Error(`flagship-dom lesson: missing ${name} (${sel})`);
    }
  }
}

export async function assertNoLegacyHubChrome(page) {
  const legacy = page.locator('.surface-hub .hub-top');
  if (await legacy.isVisible().catch(() => false)) {
    throw new Error('flagship-dom: legacy .hub-top still visible (stale hub shell)');
  }
}