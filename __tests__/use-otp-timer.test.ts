import { act, renderHook } from '@testing-library/react-native';
import { AppState, type AppStateStatus } from 'react-native';
import { useOTPTimer } from '../src/features/otp/hooks/useOTPTimer';
import { formatTime } from '../src/utils/formatTime';

beforeEach(() => {
  jest.useFakeTimers({ now: 0 });
});

afterEach(() => {
  jest.restoreAllMocks();
  jest.useRealTimers();
});

test('starts idle, runs for 60 seconds on request and unlocks when it expires', () => {
  const { result, unmount } = renderHook(() => useOTPTimer());
  expect(result.current.secondsRemaining).toBe(0);
  expect(result.current.canResend).toBe(true);
  expect(jest.getTimerCount()).toBe(0);
  act(() => result.current.restart());
  expect(formatTime(result.current.secondsRemaining)).toBe('01:00');
  expect(result.current.canResend).toBe(false);
  act(() => jest.advanceTimersByTime(59000));
  expect(formatTime(result.current.secondsRemaining)).toBe('00:01');
  act(() => jest.advanceTimersByTime(1000));
  expect(result.current.canResend).toBe(true);
  act(() => result.current.restart());
  expect(result.current.secondsRemaining).toBe(60);
  expect(result.current.canResend).toBe(false);
  unmount();
  expect(jest.getTimerCount()).toBe(0);
});

test('uses elapsed wall time after returning from the background', () => {
  let appStateChanged: ((state: AppStateStatus) => void) | undefined;
  const remove = jest.fn();
  jest.spyOn(AppState, 'addEventListener').mockImplementation((_event, listener) => {
    appStateChanged = listener;
    return { remove };
  });
  const { result, unmount } = renderHook(() => useOTPTimer());
  act(() => result.current.restart());
  act(() => appStateChanged?.('background'));
  expect(jest.getTimerCount()).toBe(0);
  jest.setSystemTime(70000);
  act(() => appStateChanged?.('active'));
  expect(result.current.canResend).toBe(true);
  unmount();
  expect(remove).toHaveBeenCalledTimes(1);
});
