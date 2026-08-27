import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ConversionError,
  convertInteger,
  formatInteger,
  parseInteger,
} from '../src/convert.ts';

test('converts decimal to hexadecimal', () => {
  assert.equal(convertInteger('255', 10, 16), 'FF');
});

test('converts binary to decimal', () => {
  assert.equal(convertInteger('1010', 2, 10), '10');
});

test('keeps negative values', () => {
  assert.equal(convertInteger('-1010', 2, 10), '-10');
});

test('parses base 36 digits case-insensitively', () => {
  assert.equal(parseInteger('zZ', 36), 35n * 36n + 35n);
});

test('groups long output from the right', () => {
  assert.equal(formatInteger(0x12345678n, 16, 4), '1234 5678');
});

test('groups negative output after the sign', () => {
  assert.equal(formatInteger(-0x12345678n, 16, 4), '-1234 5678');
});

test('group size zero disables grouping', () => {
  assert.equal(formatInteger(255n, 16, 0), 'FF');
});

test('lowercase output can be requested', () => {
  assert.equal(formatInteger(255n, 16, 4, false), 'ff');
});

test('rejects digits outside the source base', () => {
  assert.throws(() => parseInteger('2', 2), ConversionError);
});

test('rejects empty input', () => {
  assert.throws(() => parseInteger('   ', 10), /empty/);
});

test('rejects bases outside the supported range', () => {
  assert.throws(() => convertInteger('10', 1, 10), ConversionError);
  assert.throws(() => convertInteger('10', 10, 37), ConversionError);
});
