import { ACTIVATION_STORAGE_KEY } from './payhipLicense.js';

/** @typedef {{ licenseKey: string, deviceId: string, activatedAt: number, lastVerifiedAt: number, usageRegistered?: boolean }} Activation */

const memory = new Map();

async function preferencesGet(key) {
  try {
    const { Preferences } = await import('@capacitor/preferences');
    const { value } = await Preferences.get({ key });
    return value;
  } catch {
    return memory.get(key) ?? null;
  }
}

async function preferencesSet(key, value) {
  try {
    const { Preferences } = await import('@capacitor/preferences');
    await Preferences.set({ key, value });
  } catch {
    if (value == null) memory.delete(key);
    else memory.set(key, value);
  }
}

/** @returns {Promise<Activation|null>} */
export async function loadActivation() {
  const raw = await preferencesGet(ACTIVATION_STORAGE_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed?.licenseKey || !parsed?.deviceId) return null;
    return parsed;
  } catch {
    return null;
  }
}

/** @param {Activation} activation */
export async function saveActivation(activation) {
  await preferencesSet(ACTIVATION_STORAGE_KEY, JSON.stringify(activation));
}

export async function clearActivation() {
  await preferencesSet(ACTIVATION_STORAGE_KEY, null);
}

export async function getStableDeviceId() {
  try {
    const { Device } = await import('@capacitor/device');
    const info = await Device.getId();
    const id = info?.identifier || info?.uuid;
    if (id) return String(id);
  } catch {
    /* web / tests */
  }
  let fallback = memory.get('tf-device-id');
  if (!fallback) {
    fallback = `web-${Math.random().toString(36).slice(2)}-${Date.now()}`;
    memory.set('tf-device-id', fallback);
  }
  return fallback;
}