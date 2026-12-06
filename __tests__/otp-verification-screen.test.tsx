import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { OTPVerificationScreen } from '../src/features/otp';
import { demoOTPService } from '../src/features/otp/services/otpService';
import { colors } from '../src/theme/colors';

const metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, right: 0, bottom: 34, left: 0 },
};

beforeEach(() => {
  jest.useFakeTimers();
  jest.spyOn(console, 'info').mockImplementation(() => undefined);
});

afterEach(() => {
  jest.restoreAllMocks();
  jest.useRealTimers();
});

test('shows the timer, verification progress, retry feedback and success', async () => {
  render(
    <SafeAreaProvider initialMetrics={metrics}>
      <OTPVerificationScreen recipient="example@gmail.com" service={demoOTPService} />
    </SafeAreaProvider>,
  );

  expect(screen.getByRole('header', { name: 'OTP Verification' })).toBeOnTheScreen();
  expect(screen.getByText('example@gmail.com')).toBeOnTheScreen();
  expect(screen.getByText('Didn’t receive the code?')).toBeOnTheScreen();
  expect(screen.queryByText(/Resend in/)).toBeNull();
  expect(screen.getByRole('button', { name: 'Resend' })).not.toBeDisabled();
  expect(screen.queryByText(/Resend \(/)).toBeNull();
  expect(screen.getByRole('button', { name: 'Verify' })).toBeDisabled();

  fireEvent.changeText(screen.getByTestId('otp-input'), '1111');
  fireEvent.press(screen.getByRole('button', { name: 'Verify' }));
  expect(screen.getByRole('button', { name: 'Verifying…' })).toBeDisabled();
  await act(async () => {
    await jest.advanceTimersByTimeAsync(2000);
  });
  expect(screen.getByRole('alert')).toHaveTextContent(
    'That code doesn’t match. Check it and try again.',
  );

  fireEvent.changeText(screen.getByTestId('otp-input'), '2468');
  fireEvent.press(screen.getByRole('button', { name: 'Verify' }));
  await act(async () => {
    await jest.advanceTimersByTimeAsync(2000);
  });
  expect(screen.getByRole('alert')).toHaveTextContent('Your code has been verified.');
  expect(screen.queryByTestId('otp-input')).toBeNull();
});

test('dismisses a successful resend confirmation while the cooldown continues', async () => {
  render(
    <SafeAreaProvider initialMetrics={metrics}>
      <OTPVerificationScreen recipient="example@gmail.com" service={demoOTPService} />
    </SafeAreaProvider>,
  );

  expect(screen.getByRole('button', { name: 'Resend' })).not.toBeDisabled();
  fireEvent.changeText(screen.getByTestId('otp-input'), '12');
  fireEvent.press(screen.getByRole('button', { name: 'Resend' }));
  expect(screen.getByRole('button', { name: 'Resend' })).toBeDisabled();
  expect(screen.getByRole('progressbar', { name: 'Sending code', busy: true })).toBeOnTheScreen();
  expect(screen.queryByText(/Resend in/)).toBeNull();

  await act(async () => {
    await jest.advanceTimersByTimeAsync(2000);
  });
  expect(screen.queryByRole('progressbar', { name: 'Sending code' })).toBeNull();
  expect(screen.getByRole('alert')).toHaveTextContent('A new code has been requested.');
  expect(screen.getByTestId('otp-input')).toHaveDisplayValue('');
  expect(screen.queryByText(/Resend in/)).toBeNull();
  expect(screen.getByRole('button', { name: 'Resend (60s)' })).toBeDisabled();
  expect(screen.getByText('Resend (60s)')).toHaveStyle({ color: colors.disabledText });
  expect(screen.getByText('Please check your inbox for verification code.')).toBeOnTheScreen();

  act(() => jest.advanceTimersByTime(3999));
  expect(screen.getByRole('alert')).toBeOnTheScreen();

  act(() => jest.advanceTimersByTime(1));
  expect(screen.queryByRole('alert')).toBeNull();
  expect(screen.getByRole('button', { name: 'Resend (56s)' })).toBeDisabled();
  expect(screen.getByText('Resend (56s)')).toHaveStyle({ color: colors.disabledText });

  act(() => jest.advanceTimersByTime(56000));
  expect(screen.getByRole('button', { name: 'Resend' })).not.toBeDisabled();
  expect(screen.getByText('Resend')).toHaveStyle({ color: colors.primary });
  expect(screen.queryByText('Please check your inbox for verification code.')).toBeNull();
});

test('visually enables Verify with four digits and disables it after a deletion', () => {
  const verify = jest.fn(demoOTPService.verify);
  render(
    <SafeAreaProvider initialMetrics={metrics}>
      <OTPVerificationScreen recipient="example@gmail.com" service={{ ...demoOTPService, verify }} />
    </SafeAreaProvider>,
  );

  const button = () => screen.getByRole('button', { name: 'Verify' });
  const input = screen.getByTestId('otp-input');
  expect(button()).toBeDisabled();
  expect(button()).toHaveStyle({ backgroundColor: colors.disabled });

  fireEvent.changeText(input, '111');
  expect(button()).toBeDisabled();

  fireEvent.changeText(input, '1111');
  expect(button()).not.toBeDisabled();
  expect(button()).toHaveStyle({ backgroundColor: colors.buttonPrimary });

  fireEvent.changeText(input, '111');
  expect(button()).toBeDisabled();
  expect(button()).toHaveStyle({ backgroundColor: colors.disabled });
  fireEvent.press(button());
  expect(verify).not.toHaveBeenCalled();
});
