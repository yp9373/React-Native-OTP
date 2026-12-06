import {
  ActivityIndicator,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '../../../components/Button';
import { Typography } from '../../../components/Typography';
import { colors } from '../../../theme/colors';
import { OTPInput } from '../components/OTPInput';
import { OTPResend } from '../components/OTPResend';
import { useOTPVerification } from '../hooks/useOTPVerification';
import type { OTPService } from '../types/otp.types';
import { styles } from './OTPVerificationScreen.styles';

interface OTPVerificationScreenProps {
  recipient: string;
  service: OTPService;
}

const feedback = {
  idle: null,
  verifying: null,
  resending: null,
  invalid: { message: 'That code doesn’t match. Check it and try again.', error: true },
  'verify-error': { message: 'We couldn’t verify the code. Please try again.', error: true },
  verified: { message: 'Your code has been verified.', error: false },
  resent: { message: 'A new code has been requested.', error: false },
  'resend-error': { message: 'We couldn’t resend the code. Please try again.', error: true },
};

export function OTPVerificationScreen({ recipient, service }: OTPVerificationScreenProps) {
  const otp = useOTPVerification(service);
  const notice = feedback[otp.status];
  const verified = otp.status === 'verified';

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={styles.card}>
            <View style={styles.heading}>
              <Typography variant="title" accessibilityRole="header">
                OTP Verification
              </Typography>
              <Typography>Enter the verification code we just sent you on</Typography>
              <Typography style={styles.recipient}>{recipient}</Typography>
            </View>
            {!verified && (
              <>
                <OTPInput
                  value={otp.code}
                  onChange={otp.changeCode}
                  disabled={otp.busy}
                  error={otp.status === 'invalid'}
                />
                <Button
                  label="Verify"
                  loadingLabel="Verifying…"
                  disabled={!otp.canVerify}
                  loading={otp.status === 'verifying'}
                  onPress={() => {
                    Keyboard.dismiss();
                    otp.verify();
                  }}
                />
                <OTPResend
                  enabled={otp.canResend}
                  secondsRemaining={otp.secondsRemaining}
                  onResend={otp.resend}
                />
              </>
            )}
            {notice && (
              <View style={[styles.feedback, notice.error && styles.error]}>
                <Typography
                  accessibilityRole="alert"
                  accessibilityLiveRegion="polite"
                  tone={notice.error ? 'error' : 'primary'}
                >
                  {notice.message}
                </Typography>
              </View>
            )}
          </View>
        </ScrollView>
        {otp.status === 'resending' && (
          <View pointerEvents="none" style={styles.resendStatusPosition}>
            <View
              accessible
              accessibilityRole="progressbar"
              accessibilityLabel="Sending code"
              accessibilityLiveRegion="polite"
              accessibilityState={{ busy: true }}
              style={styles.resendStatus}
            >
              <ActivityIndicator
                accessible={false}
                importantForAccessibility="no"
                size="small"
                color={colors.muted}
                style={styles.resendSpinner}
              />
              <Typography variant="caption" tone="muted">
                Sending…
              </Typography>
            </View>
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
