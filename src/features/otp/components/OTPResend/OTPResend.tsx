import { StyleSheet, View } from 'react-native';
import { Button } from '../../../../components/Button';
import { Typography } from '../../../../components/Typography';
import { spacing } from '../../../../theme/spacing';

interface OTPResendProps {
  secondsRemaining: number;
  enabled: boolean;
  onResend: () => void;
}

export function OTPResend({ secondsRemaining, enabled, onResend }: OTPResendProps) {
  return (
    <View>
      <View style={styles.row}>
        <Typography>Didn’t receive the code?</Typography>
        <Button
          label={secondsRemaining > 0 ? `Resend (${secondsRemaining}s)` : 'Resend'}
          variant="secondary"
          disabled={!enabled || secondsRemaining > 0}
          onPress={onResend}
        />
      </View>
      {secondsRemaining > 0 && (
        <View style={styles.cooldown}>
          <Typography variant="caption" tone="muted">
            Please check your inbox for verification code.
          </Typography>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  cooldown: { gap: spacing.sm },
  row: {
    minHeight: 44,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    columnGap: spacing.sm,
  },
});
