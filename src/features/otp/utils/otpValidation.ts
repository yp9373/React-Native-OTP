import { MAX_OTP_LENGTH, OTP_LENGTH } from '../constants/otp.constants';

export const normalizeOTPLength = (length: number): number =>
  Number.isSafeInteger(length) && length > 0 && length <= MAX_OTP_LENGTH ? length : OTP_LENGTH;

export const sanitizeOTP = (value: string, length = OTP_LENGTH): string =>
  value.replace(/[^0-9]/g, '').slice(0, normalizeOTPLength(length));

export const isValidOTP = (value: string, length = OTP_LENGTH): boolean =>
  value.length === normalizeOTPLength(length) && /^[0-9]+$/.test(value);

export function resolveOTPInput(value: string, previous: string, length: number): string {
  const digits = value.replace(/[^0-9]/g, '');
  if (previous.length === 0 || digits.length - previous.length < length) {
    return digits.slice(0, length);
  }

  let start = 0;
  while (start < previous.length && digits[start] === previous[start]) start += 1;
  return digits.slice(start, start + length);
}
