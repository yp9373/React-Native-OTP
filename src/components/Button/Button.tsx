import { ActivityIndicator, Pressable, View } from 'react-native';
import { colors } from '../../theme/colors';
import { Typography } from '../Typography';
import { styles } from './Button.styles';

interface ButtonProps {
  label: string;
  loadingLabel?: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'primary' | 'secondary';
}

export function Button({
  label,
  loadingLabel,
  onPress,
  disabled = false,
  loading = false,
  variant = 'primary',
}: ButtonProps) {
  const inactive = disabled || loading;
  const primary = variant === 'primary';
  const compactLoading = loading && !primary;
  const visibleLabel = loading ? (loadingLabel ?? label) : label;
  const tone = primary ? 'inverse' : inactive ? 'disabled' : 'primary';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={visibleLabel}
      accessibilityLiveRegion={primary ? undefined : 'polite'}
      accessibilityState={{ disabled: inactive, busy: loading }}
      disabled={inactive}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        inactive && primary && styles.disabled,
        pressed && styles.pressed,
      ]}
    >
      <View style={[styles.content, compactLoading && styles.loadingPill]}>
        {loading && (
          <ActivityIndicator
            accessible={false}
            importantForAccessibility="no"
            size="small"
            color={primary ? colors.surface : colors.muted}
            style={compactLoading ? styles.compactSpinner : undefined}
          />
        )}
        <Typography variant={compactLoading ? 'caption' : 'label'} tone={tone}>
          {visibleLabel}
        </Typography>
      </View>
    </Pressable>
  );
}
