import { REQUEST_DELAY_MS } from '../constants/otp.constants';
import type { OTPService } from '../types/otp.types';
import { isValidOTP } from '../utils/otpValidation';

const DEMO_CODE = '2468';

function waitForDemoResponse(signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new Error('Request cancelled'));
      return;
    }
    const cancel = () => {
      clearTimeout(timeout);
      reject(new Error('Request cancelled'));
    };
    const timeout = setTimeout(() => {
      signal.removeEventListener('abort', cancel);
      resolve();
    }, REQUEST_DELAY_MS);
    signal.addEventListener('abort', cancel, { once: true });
  });
}

export const demoOTPService: OTPService = {
  async verify(code, signal) {
    if (!isValidOTP(code)) return 'invalid';
    if (__DEV__) console.info('Demo OTP submitted:', code);
    await waitForDemoResponse(signal);
    return code === DEMO_CODE ? 'verified' : 'invalid';
  },
  resend: waitForDemoResponse,
};
