import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { useState } from 'react';
import { OTPInput } from '../src/features/otp';

function ControlledInput({ initial = '', length = 4 }: { initial?: string; length?: number }) {
  const [value, setValue] = useState(initial);
  return <OTPInput value={value} length={length} onChange={setValue} />;
}

test('keeps digits, handles partial changes and enforces the length', () => {
  render(<ControlledInput />);
  const input = screen.getByLabelText('Verification code, 4 digits');
  fireEvent.changeText(input, '0a2');
  expect(input).toHaveDisplayValue('02');
  fireEvent.changeText(input, '01234');
  expect(input).toHaveDisplayValue('0123');
  fireEvent.changeText(input, '012');
  expect(input).toHaveDisplayValue('012');
  expect(screen.queryByText('3')).toBeNull();
});

test('accepts a complete paste over a partial code and supports a custom length', () => {
  render(<ControlledInput initial="1" length={6} />);
  const input = screen.getByLabelText('Verification code, 6 digits');
  fireEvent.changeText(input, '1 12-34-56');
  expect(input).toHaveDisplayValue('123456');
});

test('reflects disabled and error states without changing the value', async () => {
  const change = jest.fn();
  render(<OTPInput value="12" onChange={change} disabled error />);
  const input = screen.getByLabelText('Verification code, 4 digits');
  expect(input).toBeDisabled();
  expect(input.props.accessibilityHint).toContain('try again');
  await act(async () => {
    fireEvent.changeText(input, '9876');
  });
  expect(change).not.toHaveBeenCalled();
});
