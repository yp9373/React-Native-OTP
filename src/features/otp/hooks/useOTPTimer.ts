import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { RESEND_SECONDS } from '../constants/otp.constants';

export function useOTPTimer(durationSeconds = RESEND_SECONDS) {
  const duration = Math.max(0, Math.ceil(durationSeconds));
  const [deadline, setDeadline] = useState<number | null>(null);
  const deadlineRef = useRef(deadline);
  const [secondsRemaining, setSecondsRemaining] = useState(0);

  const restart = useCallback(() => {
    const nextDeadline = Date.now() + duration * 1000;
    deadlineRef.current = nextDeadline;
    setDeadline(nextDeadline);
    setSecondsRemaining(duration);
  }, [duration]);

  const hasElapsed = useCallback(() => {
    const activeDeadline = deadlineRef.current;
    return activeDeadline === null || Date.now() >= activeDeadline;
  }, []);

  useEffect(() => {
    if (deadline === null) return;

    let interval: ReturnType<typeof setInterval> | undefined;

    const stop = () => {
      if (interval !== undefined) clearInterval(interval);
      interval = undefined;
    };

    const sync = () => {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setSecondsRemaining(remaining);
      if (remaining === 0) stop();
      return remaining;
    };

    const start = () => {
      stop();
      if (sync() > 0) interval = setInterval(sync, 1000);
    };

    if (AppState.currentState === 'background') sync();
    else start();

    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') start();
      else stop();
    });

    return () => {
      stop();
      subscription.remove();
    };
  }, [deadline]);

  return { secondsRemaining, canResend: secondsRemaining === 0, hasElapsed, restart };
}
