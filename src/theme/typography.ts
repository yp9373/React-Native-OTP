import { StyleSheet } from 'react-native';

export const typography = StyleSheet.create({
  title: { fontSize: 32, lineHeight: 38, fontWeight: '700', letterSpacing: -0.8 },
  body: { fontSize: 18, lineHeight: 25 },
  label: { fontSize: 18, lineHeight: 24, fontWeight: '600' },
  caption: { fontSize: 14, lineHeight: 20 },
  digit: { fontSize: 27, fontWeight: '600', fontVariant: ['tabular-nums'] },
});
