import { StyleSheet } from 'react-native';

export const fonts = {
  regular: 'Poppins-Regular',
  semibold: 'Poppins-SemiBold',
  bold: 'Poppins-Bold',
} as const;

export const typography = StyleSheet.create({
  title: {
    fontFamily: fonts.bold,
    fontSize: 32,
    lineHeight: 42,
    letterSpacing: -0.8,
    includeFontPadding: false,
  },
  body: {
    fontFamily: fonts.regular,
    fontSize: 18,
    lineHeight: 27,
    includeFontPadding: false,
  },
  label: {
    fontFamily: fonts.semibold,
    fontSize: 18,
    lineHeight: 26,
    includeFontPadding: false,
  },
  caption: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 21,
    includeFontPadding: false,
  },
  digit: {
    fontFamily: fonts.semibold,
    fontSize: 27,
    lineHeight: 36,
    fontVariant: ['tabular-nums'],
    includeFontPadding: false,
  },
});
