import { Borders, buttonStyles, Control, Opacity, Radius, Space } from '@/constants';
import { useTheme } from '@/hooks';
import { IconName } from '@/types';
import type { ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  View,
  type AccessibilityState,
  type GestureResponderEvent,
  type Insets,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { AppIcon } from '../icons';
import { AppText } from '../texts';

export type AppButtonVariant = keyof ReturnType<typeof buttonStyles>;

export type AppButtonSize = 'md' | 'lg' | number;

export interface AppButtonProps {
  label?: string;
  iconLeft?: IconName;
  iconRight?: IconName;
  iconSize?: number;
  variant?: AppButtonVariant;
  size?: AppButtonSize;
  tint?: string;
  badge?: ReactNode;
  disabled?: boolean;
  accessibilityLabel?: string;
  accessibilityState?: AccessibilityState;
  hitSlop?: number | Insets;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  onPress?: (event: GestureResponderEvent) => void;
}

function resolveSize(size: AppButtonSize, iconOnly: boolean) {
  if (typeof size === 'number') return size;
  if (size === 'lg') return Control.buttonLarge;
  return iconOnly ? Control.iconButton : Control.button;
}

export function AppButton({
  label,
  iconLeft,
  iconRight,
  iconSize,
  variant = 'primary',
  size = 'md',
  tint,
  badge,
  disabled,
  accessibilityLabel,
  accessibilityState,
  hitSlop,
  style,
  labelStyle,
  onPress,
}: AppButtonProps) {
  const colors = useTheme();
  const variantStyle = buttonStyles(colors)[variant];
  const iconColor = disabled ? colors.inkMuted : (tint ?? variantStyle.icon);
  const iconOnly = !label;
  const dimension = resolveSize(size, iconOnly);
  const glyphSize = iconSize ?? (iconOnly ? Control.iconButtonIcon : Control.buttonIcon);

  const leftIcon = iconLeft ? <AppIcon name={iconLeft} size={glyphSize} color={iconColor} /> : null;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ ...accessibilityState, disabled }}
      disabled={disabled}
      hitSlop={hitSlop}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        iconOnly ? { width: dimension, height: dimension } : [styles.labeled, { minHeight: dimension }],
        variantStyle.surface,
        style,
        pressed && { opacity: Opacity.pressed },
        disabled && { opacity: Opacity.disabled },
      ]}
    >
      {leftIcon && badge ? (
        <View>
          {leftIcon}
          {badge}
        </View>
      ) : (
        leftIcon
      )}
      {label ? (
        <AppText
          variant="button"
          style={[variantStyle.label, tint && { color: tint }, labelStyle, disabled && { color: colors.inkMuted }]}
        >
          {label}
        </AppText>
      ) : null}
      {iconRight ? <AppIcon name={iconRight} size={glyphSize} color={iconColor} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.full,
    borderWidth: Borders.thin,
  },
  labeled: {
    gap: Space.sm,
    paddingHorizontal: Space.xl,
  },
});
