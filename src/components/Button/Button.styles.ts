import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';

export const styles = StyleSheet.create({
  base: {
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
    padding: spacing.md,
  },
  primary: { backgroundColor: colors.buttonPrimary },
  secondary: { backgroundColor: 'transparent', minHeight: 44, paddingHorizontal: 0 },
  content: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  loadingPill: {
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 14,
    backgroundColor: colors.loadingSurface,
  },
  compactSpinner: { width: 14, height: 14, transform: [{ scale: 0.7 }] },
  pressed: { opacity: 0.8 },
  disabled: { backgroundColor: colors.disabled },
});
