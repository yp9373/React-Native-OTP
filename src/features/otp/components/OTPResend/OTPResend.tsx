import { StyleSheet, View } from 'react-native';
import { Button } from '../../../../components/Button';
import { Typography } from '../../../../components/Typography';
import { spacing } from '../../../../theme/spacing';
import { formatTime } from '../../../../utils/formatTime';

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
          label="Resend"
          variant="secondary"
          disabled={!enabled}
          onPress={onResend}
        />
      </View>
      {secondsRemaining > 0 && (
        <Typography variant="caption" tone="muted">
          {`Resend in ${formatTime(secondsRemaining)}`}
        </Typography>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    columnGap: spacing.sm,
  },
});
