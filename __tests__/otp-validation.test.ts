import { isValidOTP, sanitizeOTP } from '../src/features/otp/utils/otpValidation';

test.each([
  ['', false],
  ['123', false],
  ['0123', true],
  ['12a3', false],
  ['12345', false],
  ['1234\n', false],
])('validates the code %j', (code, expected) => {
  expect(isValidOTP(code)).toBe(expected);
});

test('normalizes mixed input and preserves leading zeroes', () => {
  expect(sanitizeOTP(' 01-2a34')).toBe('0123');
  expect(sanitizeOTP('1234', 2)).toBe('12');
});
