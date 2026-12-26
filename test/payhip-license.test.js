import test from 'node:test';
import assert from 'node:assert/strict';
import {
  gateDecision,
  isPayhipLicenseInvalidResponse,
  isPayhipLicenseValidResponse,
  OFFLINE_GRACE_MS,
  verifyPayhipLicense,
} from '../src/license/payhipLicense.js';

test('isPayhipLicenseValidResponse accepts enabled license', () => {
  const body = JSON.stringify({ data: { enabled: true, uses: 1 } });
  assert.equal(isPayhipLicenseValidResponse(200, body).ok, true);
});

test('isPayhipLicenseValidResponse rejects disabled', () => {
  const body = JSON.stringify({ data: { enabled: false } });
  assert.equal(isPayhipLicenseValidResponse(200, body).ok, false);
});

test('isPayhipLicenseInvalidResponse handles empty data', () => {
  assert.equal(isPayhipLicenseInvalidResponse(200, JSON.stringify({ data: [] })), true);
});

test('gateDecision offline grace', () => {
  const now = Date.now();
  const act = { licenseKey: 'k', deviceId: 'd', activatedAt: now, lastVerifiedAt: now };
  assert.equal(gateDecision(act, now, { online: false }).locked, false);
  assert.equal(gateDecision(act, now + OFFLINE_GRACE_MS + 1, { online: false }).locked, true);
});

test('verifyPayhipLicense requires secret', async () => {
  const r = await verifyPayhipLicense('abc', { productSecret: '' });
  assert.equal(r.ok, false);
  assert.equal(r.messageKey, 'misconfigured');
});