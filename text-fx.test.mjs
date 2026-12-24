import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const {
  computeScrambleFrame,
  resolveClickableTextTarget
} = require('./text-fx.js');

test('computeScrambleFrame returns exact text at boundary progress values', () => {
  assert.equal(computeScrambleFrame('SAVE .VCF', 0, 3), 'SAVE .VCF');
  assert.equal(computeScrambleFrame('SAVE .VCF', 1, 3), 'SAVE .VCF');
  assert.equal(computeScrambleFrame('', 0.5, 2), '');
});

test('computeScrambleFrame preserves length, spaces, punctuation, and character class', () => {
  const input = 'Save Contact (.vcf)';
  const frame = computeScrambleFrame(input, 0.25, 5);
  assert.equal(frame.length, input.length);
  assert.equal(frame[4], ' ');
  assert.equal(frame[12], ' ');
  assert.equal(frame[13], '(');
  assert.equal(frame[14], '.');
  assert.equal(frame[18], ')');
  // Characters before lockedCount (floor(0.25 * 19) = 4) stay locked to original
  assert.equal(frame.slice(0, 4), 'Save');
});

test('computeScrambleFrame mutates characters inside the active decode wave', () => {
  const input = 'TELEMETRY';
  const frames = [1, 2, 3, 4].map((seed) => computeScrambleFrame(input, 0.2, seed));
  assert.ok(frames.some((f) => f !== input), 'Expected active wave to scramble characters');
  assert.ok(frames.every((f) => f.length === input.length), 'Expected exact length preservation');
});

test('resolveClickableTextTarget skips disabled controls and resolves primary text elements', () => {
  const fakeText = { id: 'label' };
  const activeBtn = {
    hasAttribute: () => false,
    getAttribute: () => null,
    matches: () => false,
    querySelector: () => fakeText
  };
  const child = {
    closest: () => activeBtn
  };

  const resolved = resolveClickableTextTarget(child);
  assert.deepEqual(resolved, { control: activeBtn, textEl: fakeText });

  const disabledBtn = {
    hasAttribute: (attr) => attr === 'disabled',
    getAttribute: () => null,
    matches: () => true,
    querySelector: () => null
  };
  assert.equal(resolveClickableTextTarget({ closest: () => disabledBtn }), null);
});
