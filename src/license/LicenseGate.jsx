import { useCallback, useEffect, useState } from 'react';
import { LICENSE_STR } from './licenseStrings.js';
import {
  PAYHIP_PURCHASE_URL,
  gateDecision,
  verifyPayhipLicense,
  registerPayhipUsage,
} from './payhipLicense.js';
import { clearActivation, getStableDeviceId, loadActivation, saveActivation } from './licenseStorage.js';
import { productSecretFromEnv } from './buildSecret.js';

const LOCKED = import.meta.env.VITE_ANDROID_LOCKED === 'true';
/** Present in Payhip-locked Android bundles for release APK audit. */
const ANDROID_BUILD_TAG = import.meta.env.VITE_TF_ANDROID_BUILD_TAG || '';
const PRODUCT_SECRET = productSecretFromEnv();

export function isAndroidLicenseLockEnabled() {
  return LOCKED;
}

async function refreshActivation(activation, { online, fetchImpl }) {
  if (!activation || !PRODUCT_SECRET) return activation;
  const verified = await verifyPayhipLicense(activation.licenseKey, {
    fetchImpl,
    productSecret: PRODUCT_SECRET,
  });
  if (!verified.ok) return null;
  if (!activation.usageRegistered) {
    const usage = await registerPayhipUsage(activation.licenseKey, {
      fetchImpl,
      productSecret: PRODUCT_SECRET,
    });
    if (usage.ok) activation.usageRegistered = true;
  }
  const next = { ...activation, lastVerifiedAt: Date.now() };
  await saveActivation(next);
  return next;
}

/** Desktop / CI builds skip hooks entirely so Playwright never pays StrictMode gate overhead. */
export function LicenseGate({ children }) {
  if (!LOCKED) return children;
  return <AndroidLicenseGate>{children}</AndroidLicenseGate>;
}

function AndroidLicenseGate({ children }) {
  const [lang, setLang] = useState(() =>
    typeof navigator !== 'undefined' && navigator.language?.startsWith('es') ? 'es' : 'en',
  );
  const [activation, setActivation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [keyInput, setKeyInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [errorKey, setErrorKey] = useState('');

  const online = typeof navigator !== 'undefined' ? navigator.onLine !== false : true;
  const copy = LICENSE_STR[lang] || LICENSE_STR.en;

  const boot = useCallback(async () => {
    if (!PRODUCT_SECRET) {
      setErrorKey('misconfigured');
      setLoading(false);
      return;
    }
    let act = await loadActivation();
    const gate = gateDecision(act, Date.now(), { online });
    if (gate.shouldReverify && act && online) {
      act = await refreshActivation(act, { online, fetchImpl: fetch });
    }
    if (act) {
      const g2 = gateDecision(act, Date.now(), { online });
      if (!g2.locked) {
        setActivation(act);
        setLoading(false);
        return;
      }
      setErrorKey(g2.reason || 'no_activation');
    }
    setLoading(false);
  }, [online]);

  useEffect(() => {
    boot();
  }, [boot]);

  async function onActivate(e) {
    e.preventDefault();
    if (!PRODUCT_SECRET) {
      setErrorKey('misconfigured');
      return;
    }
    setBusy(true);
    setErrorKey('');
    const deviceId = await getStableDeviceId();
    const verified = await verifyPayhipLicense(keyInput, {
      fetchImpl: fetch,
      productSecret: PRODUCT_SECRET,
    });
    if (!verified.ok) {
      setErrorKey(verified.messageKey || 'invalid');
      setBusy(false);
      return;
    }
    await registerPayhipUsage(keyInput, { fetchImpl: fetch, productSecret: PRODUCT_SECRET });
    const act = {
      licenseKey: keyInput.trim(),
      deviceId,
      activatedAt: Date.now(),
      lastVerifiedAt: Date.now(),
      usageRegistered: true,
    };
    await saveActivation(act);
    setActivation(act);
    setBusy(false);
  }

  if (loading) {
    return (
      <div className="license-gate license-gate--loading">
        <p>{copy.activating}</p>
      </div>
    );
  }
  if (activation && !gateDecision(activation, Date.now(), { online }).locked) {
    return children;
  }

  const err = errorKey ? copy.errors[errorKey] || copy.errors.invalid : '';

  return (
    <div className="license-gate" data-tf-build={ANDROID_BUILD_TAG || undefined}>
      <div className="license-gate__card">
        <div className="license-gate__lang">
          <button type="button" className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>
            EN
          </button>
          <button type="button" className={lang === 'es' ? 'active' : ''} onClick={() => setLang('es')}>
            ES
          </button>
        </div>
        <h1>{copy.title}</h1>
        <p className="license-gate__sub">{copy.subtitle}</p>
        <form onSubmit={onActivate}>
          <input
            value={keyInput}
            onChange={(e) => setKeyInput(e.target.value)}
            placeholder={copy.placeholder}
            autoComplete="off"
            spellCheck={false}
          />
          <button type="submit" disabled={busy}>
            {busy ? copy.activating : copy.activate}
          </button>
        </form>
        {err ? <p className="license-gate__err">{err}</p> : null}
        <p className="license-gate__note">{copy.offlineNote}</p>
        <a className="license-gate__buy" href={PAYHIP_PURCHASE_URL} target="_blank" rel="noopener noreferrer">
          {copy.buy}
        </a>
        {activation ? (
          <button type="button" className="license-gate__clear" onClick={() => clearActivation().then(() => boot())}>
            Reset license on this device
          </button>
        ) : null}
      </div>
    </div>
  );
}