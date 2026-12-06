import { useEffect, useRef, useState } from 'react';
import { RESEND_CONFIRMATION_MS } from '../constants/otp.constants';
import type { OTPService } from '../types/otp.types';
import { isValidOTP } from '../utils/otpValidation';
import { useOTPTimer } from './useOTPTimer';

type Status =
  | 'idle'
  | 'verifying'
  | 'invalid'
  | 'verify-error'
  | 'verified'
  | 'resending'
  | 'resent'
  | 'resend-error';

export function useOTPVerification(service: OTPService) {
  const [code, setCode] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const pending = useRef<AbortController | null>(null);
  const verified = useRef(false);
  const { secondsRemaining, canResend, hasElapsed, restart } = useOTPTimer();
  const busy = status === 'verifying' || status === 'resending';

  useEffect(
    () => () => {
      pending.current?.abort();
      pending.current = null;
    },
    [],
  );

  useEffect(() => {
    if (status !== 'resent') return;

    const dismissal = setTimeout(() => {
      setStatus((current) => (current === 'resent' ? 'idle' : current));
    }, RESEND_CONFIRMATION_MS);

    return () => clearTimeout(dismissal);
  }, [status]);

  function changeCode(value: string) {
    if (pending.current || verified.current) return;
    setCode(value);
    setStatus('idle');
  }

  async function runRequest(action: 'verify' | 'resend') {
    if (pending.current || verified.current) return;
    if (action === 'verify' ? !isValidOTP(code) : !hasElapsed()) return;

    const controller = new AbortController();
    pending.current = controller;
    setStatus(action === 'verify' ? 'verifying' : 'resending');
    try {
      if (action === 'verify') {
        const result = await service.verify(code, controller.signal);
        if (controller.signal.aborted) return;
        verified.current = result === 'verified';
        if (verified.current) setCode('');
        setStatus(result);
      } else {
        await service.resend(controller.signal);
        if (controller.signal.aborted) return;
        restart();
        setCode('');
        setStatus('resent');
      }
    } catch {
      if (!controller.signal.aborted)
        setStatus(action === 'verify' ? 'verify-error' : 'resend-error');
    } finally {
      if (pending.current === controller) pending.current = null;
    }
  }

  return {
    code,
    changeCode,
    status,
    busy,
    secondsRemaining,
    canVerify: !busy && status !== 'verified' && isValidOTP(code),
    canResend: !busy && status !== 'verified' && canResend,
    verify: () => runRequest('verify'),
    resend: () => runRequest('resend'),
  };
}
