import { act, renderHook } from '@testing-library/react-native';
import { useOTPVerification } from '../src/features/otp/hooks/useOTPVerification';
import { demoOTPService } from '../src/features/otp/services/otpService';

beforeEach(() => {
  jest.useFakeTimers();
  jest.spyOn(console, 'info').mockImplementation(() => undefined);
});

afterEach(() => {
  jest.restoreAllMocks();
  jest.useRealTimers();
});

test('verifies a valid demo code once and clears it on success', async () => {
  const verify = jest.fn(demoOTPService.verify);
  const { result } = renderHook(() => useOTPVerification({ ...demoOTPService, verify }));
  expect(result.current.canVerify).toBe(false);
  act(() => result.current.changeCode('2468'));
  act(() => {
    result.current.verify();
    result.current.verify();
  });
  expect(verify).toHaveBeenCalledTimes(1);
  expect(result.current.status).toBe('verifying');
  expect(result.current.canVerify).toBe(false);
  await act(async () => {
    await jest.advanceTimersByTimeAsync(2000);
  });
  expect(result.current.status).toBe('verified');
  expect(result.current.code).toBe('');
});

test('reports a rejected code and allows retry', async () => {
  const { result } = renderHook(() => useOTPVerification(demoOTPService));
  act(() => result.current.changeCode('1111'));
  act(() => {
    result.current.verify();
  });
  await act(async () => {
    await jest.advanceTimersByTimeAsync(2000);
  });
  expect(result.current.status).toBe('invalid');
  expect(result.current.canVerify).toBe(true);
  act(() => result.current.changeCode('1'));
  expect(result.current.status).toBe('idle');
  expect(result.current.canVerify).toBe(false);
});

test('allows the first resend immediately and blocks duplicates during the request and cooldown', async () => {
  const resend = jest.fn(demoOTPService.resend);
  const { result } = renderHook(() => useOTPVerification({ ...demoOTPService, resend }));
  expect(result.current.secondsRemaining).toBe(0);
  expect(result.current.canResend).toBe(true);
  act(() => {
    result.current.resend();
    result.current.resend();
  });
  expect(resend).toHaveBeenCalledTimes(1);
  expect(result.current.status).toBe('resending');
  await act(async () => {
    await jest.advanceTimersByTimeAsync(2000);
  });
  expect(result.current.status).toBe('resent');
  expect(result.current.secondsRemaining).toBe(60);
  expect(result.current.canResend).toBe(false);
  act(() => {
    result.current.resend();
  });
  expect(resend).toHaveBeenCalledTimes(1);
});

test('cancels an in-flight verification on unmount', () => {
  const verify = jest.fn(demoOTPService.verify);
  const { result, unmount } = renderHook(() => useOTPVerification({ ...demoOTPService, verify }));
  act(() => result.current.changeCode('2468'));
  act(() => {
    result.current.verify();
  });
  const signal = verify.mock.calls[0]?.[1];
  expect(signal?.aborted).toBe(false);
  unmount();
  expect(signal?.aborted).toBe(true);
  expect(jest.getTimerCount()).toBe(0);
});

test('keeps the typed code and allows retry when resend fails', async () => {
  const resend = jest.fn(demoOTPService.resend).mockRejectedValueOnce(new Error('Unavailable'));
  const { result } = renderHook(() => useOTPVerification({ ...demoOTPService, resend }));
  act(() => result.current.changeCode('12'));
  await act(async () => {
    await result.current.resend();
  });

  expect(result.current.status).toBe('resend-error');
  expect(result.current.code).toBe('12');
  expect(result.current.secondsRemaining).toBe(0);
  expect(result.current.canResend).toBe(true);
  act(() => jest.advanceTimersByTime(4000));
  expect(result.current.status).toBe('resend-error');
});
