import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { decodeXorBase64 } from '../src/license/buildSecret.js';

describe('buildSecret', () => {
  it('decodes XOR base64 payload', () => {
    const plain = 'test-secret-key-123';
    const salt = Buffer.from('random-salt-bytes-!!', 'utf8');
    const enc = Buffer.alloc(plain.length);
    for (let i = 0; i < plain.length; i += 1) enc[i] = plain.charCodeAt(i) ^ salt[i % salt.length];
    assert.equal(decodeXorBase64(enc.toString('base64'), salt.toString('base64')), plain);
  });
});