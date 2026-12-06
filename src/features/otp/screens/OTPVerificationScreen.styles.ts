import { StyleSheet } from 'react-native';
import { colors } from '../../../theme/colors';
import { spacing } from '../../../theme/spacing';
import { fonts } from '../../../theme/typography';

export const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  keyboard: { flex: 1 },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingTop: spacing.xl,
    paddingBottom: spacing.section * 2,
  },
  card: {
    alignSelf: 'center',
    width: '78%',
    maxWidth: 360,
    backgroundColor: colors.surface,
    gap: spacing.xxl,
  },
  heading: { gap: spacing.lg },
  recipient: { fontFamily: fonts.semibold },
  feedback: { padding: spacing.md, borderRadius: 10, backgroundColor: colors.accent },
  error: { backgroundColor: colors.errorBackground },
  resendStatusPosition: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    bottom: spacing.lg,
    alignItems: 'center',
  },
  resendStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: 20,
    backgroundColor: colors.accent,
  },
  resendSpinner: { transform: [{ scale: 0.8 }] },
});
