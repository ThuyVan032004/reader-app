import { textStyles } from '@/constants';
import { useTheme } from '@/hooks';
import { AppColors } from '@/types';
import type { ReactNode } from 'react';
import { Text, type TextProps } from 'react-native';

export type TextVariant = keyof typeof textStyles;

export interface AppTextProps extends TextProps {
  variant?: TextVariant;
  color?: keyof AppColors;
  children?: ReactNode;
}

export function AppText({ variant = 'body', color = 'ink', style, children, ...rest }: AppTextProps) {
  const colors = useTheme();

  return (
    <Text style={[textStyles[variant], { color: colors[color] }, style]} {...rest}>
      {children}
    </Text>
  );
}
