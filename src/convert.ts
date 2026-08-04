export const MIN_BASE = 2;
export const MAX_BASE = 36;

const DIGITS = '0123456789abcdefghijklmnopqrstuvwxyz';

export class ConversionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ConversionError';
  }
}

export function validateBase(base: number, label = 'base'): number {
  if (!Number.isInteger(base) || base < MIN_BASE || base > MAX_BASE) {
    throw new ConversionError(`${label} must be an integer between ${MIN_BASE} and ${MAX_BASE}`);
  }
  return base;
}

function digitValue(char: string): number {
  return DIGITS.indexOf(char.toLowerCase());
}

export function parseInteger(input: string, base: number): bigint {
  validateBase(base, 'source base');
  const text = input.trim();
  if (text.length === 0) {
    throw new ConversionError('input is empty');
  }

  let sign = 1n;
  let digits = text;
  if (text[0] === '+' || text[0] === '-') {
    sign = text[0] === '-' ? -1n : 1n;
    digits = text.slice(1);
  }
  if (digits.length === 0) {
    throw new ConversionError('input has a sign but no digits');
  }

  let value = 0n;
  const radix = BigInt(base);
  for (const char of digits) {
    const digit = digitValue(char);
    if (digit < 0 || digit >= base) {
      throw new ConversionError(`invalid digit ${JSON.stringify(char)} for base ${base}`);
    }
    value = value * radix + BigInt(digit);
  }
  return value * sign;
}

function validateGroupSize(groupSize: number): number {
  if (!Number.isInteger(groupSize) || groupSize < 0 || groupSize > 16) {
    throw new ConversionError('group size must be an integer between 0 and 16');
  }
  return groupSize;
}

export function formatInteger(value: bigint, base: number, groupSize = 4, uppercase = true): string {
  validateBase(base, 'target base');
  validateGroupSize(groupSize);
  const negative = value < 0n;
  const absolute = negative ? -value : value;
  let digits = absolute.toString(base);
  if (uppercase) {
    digits = digits.toUpperCase();
  }
  if (groupSize > 0 && digits.length > groupSize) {
    const chunks: string[] = [];
    for (let end = digits.length; end > 0; end -= groupSize) {
      const start = Math.max(0, end - groupSize);
      chunks.unshift(digits.slice(start, end));
    }
    digits = chunks.join(' ');
  }
  return negative ? `-${digits}` : digits;
}

export function convertInteger(
  input: string,
  from: number,
  to: number,
  groupSize = 4,
  uppercase = true,
): string {
  const value = parseInteger(input, from);
  return formatInteger(value, to, groupSize, uppercase);
}
