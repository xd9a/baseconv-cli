import test from 'node:test';
import assert from 'node:assert/strict';
import { convertInteger, formatInteger, parseInteger } from '../src/convert.ts';

test('converts base 36 to decimal', () => {
  assert.equal(convertInteger('zz', 36, 10), '1295');
});

test('handles the largest supported base', () => {
  assert.equal(parseInteger('10', 36), 36n);
});

test('rejects an empty signed value', () => {
  assert.throws(() => parseInteger('-', 10), /sign/);
});

test('groups a value shorter than the group size', () => {
  assert.equal(formatInteger(15n, 16, 4), 'F');
});
