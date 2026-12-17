import { SymbolView } from 'expo-symbols';
import type { StyleProp, ViewStyle } from 'react-native';

import { Icons } from '@/constants';
import { useTheme } from '@/hooks';
import { IconName } from '@/types';

export interface AppIconProps {
  name: IconName;
  size?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
}

export function AppIcon({ name, size = 20, color, style }: AppIconProps) {
  const colors = useTheme();
  return (
    <SymbolView
      name={Icons[name]}
      size={size}
      tintColor={color ?? colors.ink}
      style={[{ width: size, height: size }, style]}
    />
  );
}
