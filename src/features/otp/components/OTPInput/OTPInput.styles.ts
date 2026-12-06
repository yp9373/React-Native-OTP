import { StyleSheet } from 'react-native';
import { colors } from '../../../../theme/colors';
import { spacing } from '../../../../theme/spacing';

export const styles = StyleSheet.create({
  group: { alignSelf: 'flex-start', width: '100%', maxWidth: 360 },
  row: { flexDirection: 'row', gap: spacing.lg, backgroundColor: colors.surface, zIndex: 1 },
  compact: { gap: spacing.xs },
  digit: {
    flex: 1,
    minHeight: 60,
    borderWidth: 1,
    borderRadius: 9,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  error: { borderColor: colors.error },
  active: { borderColor: colors.primary, borderWidth: 2 },
  disabled: { borderColor: colors.border },
  nativeInput: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    color: 'transparent',
    backgroundColor: 'transparent',
    padding: 0,
  },
});
