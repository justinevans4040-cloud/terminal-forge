/** Payhip license verification — testable core (inject fetch). */

export const PAYHIP_VERIFY_URL = 'https://payhip.com/api/v2/license/verify';
export const PAYHIP_USAGE_URL = 'https://payhip.com/api/v2/license/usage';
export const PAYHIP_PURCHASE_URL = 'https://payhip.com/b/qHXlV';
export const OFFLINE_GRACE_MS = 30 * 24 * 60 * 60 * 1000;
export const REV_VERIFY_MS = 24 * 60 * 60 * 1000;
export const MAX_DEVICE_USES = 3;

function parseBody(text) {
  const t = String(text || '').trim();
  if (!t) return { empty: true, json: null };
  try {
    return { empty: false, json: JSON.parse(t) };
  } catch {
    return { empty: false, json: null };
  }
}

export function isPayhipLicenseValidResponse(status, bodyText) {
  if (status !== 200) return { ok: false, reason: 'http' };
  const { json } = parseBody(bodyText);
  if (!json || json.error === true) return { ok: false, reason: 'error_flag' };
  if (Array.isArray(json.data) && json.data.length === 0) return { ok: false, reason: 'empty_data' };
  const row = json.data && !Array.isArray(json.data) ? json.data : json.data?.[0];
  if (!row?.enabled) return { ok: false, reason: 'disabled' };
  if (typeof row.uses === 'number' && row.uses >= MAX_DEVICE_USES) {
    return { ok: false, reason: 'device_limit', uses: row.uses };
  }
  return { ok: true, data: row };
}

export function isPayhipLicenseInvalidResponse(status, bodyText) {
  if (status === 400) return true;
  const { empty, json } = parseBody(bodyText);
  if (empty) return true;
  if (json?.error === true) return true;
  if (Array.isArray(json?.data) && json.data.length === 0) return true;
  return false;
}

export async function verifyPayhipLicense(licenseKey, { fetchImpl = fetch, productSecret } = {}) {
  if (!licenseKey?.trim()) {
    return { ok: false, messageKey: 'empty_key' };
  }
  if (!productSecret) {
    return { ok: false, messageKey: 'misconfigured' };
  }
  const url = `${PAYHIP_VERIFY_URL}?license_key=${encodeURIComponent(licenseKey.trim())}`;
  let res;
  try {
    res = await fetchImpl(url, {
      method: 'GET',
      headers: { 'product-secret-key': productSecret },
    });
  } catch {
    return { ok: false, messageKey: 'network' };
  }
  const bodyText = await res.text();
  const parsed = isPayhipLicenseValidResponse(res.status, bodyText);
  if (parsed.ok) {
    return { ok: true, data: parsed.data };
  }
  if (parsed.reason === 'device_limit') {
    return { ok: false, messageKey: 'device_limit', uses: parsed.uses };
  }
  if (isPayhipLicenseInvalidResponse(res.status, bodyText) || !parsed.ok) {
    return { ok: false, messageKey: 'invalid' };
  }
  return { ok: false, messageKey: 'invalid' };
}

export async function registerPayhipUsage(licenseKey, { fetchImpl = fetch, productSecret } = {}) {
  if (!productSecret || !licenseKey?.trim()) return { ok: false };
  try {
    const res = await fetchImpl(PAYHIP_USAGE_URL, {
      method: 'PUT',
      headers: {
        'product-secret-key': productSecret,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ license_key: licenseKey.trim() }),
    });
    return { ok: res.status >= 200 && res.status < 300 };
  } catch {
    return { ok: false };
  }
}

/**
 * @param {{ licenseKey: string, deviceId: string, activatedAt: number, lastVerifiedAt: number, usageRegistered?: boolean }} activation
 */
export function gateDecision(activation, now = Date.now(), { online = true } = {}) {
  if (!activation?.licenseKey || !activation.deviceId) {
    return { locked: true, reason: 'no_activation' };
  }
  const lastOk = activation.lastVerifiedAt || activation.activatedAt || 0;
  if (!online) {
    if (now - lastOk <= OFFLINE_GRACE_MS) return { locked: false, reason: 'offline_ok' };
    return { locked: true, reason: 'offline_expired' };
  }
  return { locked: false, reason: 'cached_ok', shouldReverify: now - lastOk >= REV_VERIFY_MS };
}

export const ACTIVATION_STORAGE_KEY = 'tf-payhip-activation-v1';