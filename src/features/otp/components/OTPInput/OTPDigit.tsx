import { View } from 'react-native';
import { Typography } from '../../../../components/Typography';
import { styles } from './OTPInput.styles';

interface OTPDigitProps {
  digit: string;
  active: boolean;
  error: boolean;
  disabled: boolean;
}

export function OTPDigit({ digit, active, error, disabled }: OTPDigitProps) {
  return (
    <View
      style={[
        styles.digit,
        error && styles.error,
        active && styles.active,
        disabled && styles.disabled,
      ]}
    >
      <Typography variant="digit">{digit}</Typography>
    </View>
  );
}
