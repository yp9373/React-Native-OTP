import { Text, type TextProps } from 'react-native';
import { typography } from '../../theme/typography';
import { styles } from './Typography.styles';

interface TypographyProps extends TextProps {
  variant?: keyof typeof typography;
  tone?: keyof typeof styles;
}

export function Typography({ variant = 'body', tone = 'ink', style, ...props }: TypographyProps) {
  return <Text {...props} style={[typography[variant], styles[tone], style]} />;
}
