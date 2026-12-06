import { useState } from 'react';
import { Platform, TextInput, View } from 'react-native';
import { OTP_LENGTH } from '../../constants/otp.constants';
import { normalizeOTPLength, resolveOTPInput, sanitizeOTP } from '../../utils/otpValidation';
import { OTPDigit } from './OTPDigit';
import { styles } from './OTPInput.styles';

interface OTPInputProps {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  disabled?: boolean;
  error?: boolean;
  accessibilityLabel?: string;
}

export function OTPInput({
  value,
  onChange,
  length = OTP_LENGTH,
  disabled = false,
  error = false,
  accessibilityLabel,
}: OTPInputProps) {
  const [focused, setFocused] = useState(false);
  const digits = normalizeOTPLength(length);
  const normalized = sanitizeOTP(value, digits);
  const active = Math.min(normalized.length, digits - 1);

  return (
    <View style={styles.group}>
      <TextInput
        accessibilityLabel={accessibilityLabel ?? `Verification code, ${digits} digits`}
        accessibilityHint={
          error ? 'Check the code and try again.' : 'You can type or paste the code.'
        }
        accessibilityState={{ disabled }}
        testID="otp-input"
        value={normalized}
        onChangeText={(text) => {
          if (!disabled) onChange(resolveOTPInput(text, normalized, digits));
        }}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={styles.nativeInput}
        inputMode="numeric"
        keyboardType="number-pad"
        editable={!disabled}
        caretHidden
        underlineColorAndroid="transparent"
        autoCorrect={false}
        autoCapitalize="none"
        textContentType={Platform.OS === 'ios' ? 'oneTimeCode' : undefined}
        autoComplete={Platform.OS === 'android' ? 'sms-otp' : undefined}
        importantForAutofill="yes"
      />
      <View
        style={[styles.row, digits > OTP_LENGTH && styles.compact]}
        pointerEvents="none"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        {Array.from({ length: digits }, (_, index) => (
          <OTPDigit
            key={index}
            digit={normalized[index] ?? ''}
            active={!disabled && focused && index === active}
            error={error}
            disabled={disabled}
          />
        ))}
      </View>
    </View>
  );
}
