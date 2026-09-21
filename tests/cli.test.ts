import test from 'node:test';
import assert from 'node:assert/strict';
import { parseCli } from '../src/cli.ts';

test('parses required flags', () => {
  const options = parseCli(['node', 'baseconv', '255', '--from', '10', '--to', '16']);
  assert.equal(options.input, '255');
  assert.equal(options.from, 10);
  assert.equal(options.to, 16);
  assert.equal(options.group, 4);
  assert.equal(options.uppercase, true);
});

test('parses grouping and lowercase flags', () => {
  const options = parseCli([
    'node',
    'baseconv',
    'ffff',
    '--from',
    '16',
    '--to',
    '2',
    '--group',
    '8',
    '--no-uppercase',
  ]);
  assert.equal(options.group, 8);
  assert.equal(options.uppercase, false);
});

test('returns help without requiring input', () => {
  const options = parseCli(['node', 'baseconv', '--help']);
  assert.equal(options.help, true);
});

test('rejects a missing input', () => {
  assert.throws(() => parseCli(['node', 'baseconv', '--from', '10', '--to', '16']), /missing/);
});

test('rejects repeated input values', () => {
  assert.throws(() => parseCli(['node', 'baseconv', '1', '2']), /only one/);
});
