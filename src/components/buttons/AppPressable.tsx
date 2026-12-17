import { Opacity } from '@/constants';
import type { ReactNode } from 'react';
import {
  Pressable,
  type AccessibilityState,
  type GestureResponderEvent,
  type Insets,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

export interface AppPressableProps {
  children?: ReactNode;
  disabled?: boolean;
  accessibilityLabel?: string;
  accessibilityState?: AccessibilityState;
  hitSlop?: number | Insets;
  style?: StyleProp<ViewStyle>;
  pressedStyle?: StyleProp<ViewStyle>;
  onPress?: (event: GestureResponderEvent) => void;
}

export function AppPressable({
  children,
  disabled,
  accessibilityLabel,
  accessibilityState,
  hitSlop,
  style,
  pressedStyle = { opacity: Opacity.pressed },
  onPress,
}: AppPressableProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ ...accessibilityState, disabled }}
      disabled={disabled}
      hitSlop={hitSlop}
      onPress={onPress}
      style={({ pressed }) => [style, pressed && pressedStyle, disabled && { opacity: Opacity.disabled }]}
    >
      {children}
    </Pressable>
  );
}
