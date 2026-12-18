import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeEquirectLogoPlacements,
  decaySpinBoost,
  getSphereAccentHex,
} from './sphereMath';

test('computeEquirectLogoPlacements places two opposite 1:1 equatorial logos', () => {
  const [front, back] = computeEquirectLogoPlacements(1024, 512, 0.66);

  assert.equal(front.cx, 256);
  assert.equal(back.cx, 768);
  assert.equal(front.cy, 256);
  assert.equal(back.cy, 256);
  assert.equal(front.drawWidth, front.drawHeight);
  assert.equal(back.drawWidth, back.drawHeight);
  assert.ok(front.radius > 100 && front.radius < 256);
});

test('decaySpinBoost smoothly reduces click spin impulse toward zero', () => {
  const afterSmallStep = decaySpinBoost(8.0, 0.05);
  assert.ok(afterSmallStep < 8.0 && afterSmallStep > 0);

  const afterTinyValue = decaySpinBoost(0.0005, 0.05);
  assert.equal(afterTinyValue, 0);
});

test('getSphereAccentHex maps dev and qa modes to expected palette hex values', () => {
  assert.equal(getSphereAccentHex('dev'), 0x38bdf8);
  assert.equal(getSphereAccentHex('qa'), 0x10b981);
});
