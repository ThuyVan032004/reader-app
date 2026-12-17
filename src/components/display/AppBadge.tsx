import { Control, Radius, Space } from '@/constants';
import { useTheme } from '@/hooks';
import { StyleSheet, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import { AppText } from '../texts';

export type AppBadgeVariant = 'count' | 'tag';

export interface AppBadgeProps {
  variant?: AppBadgeVariant;
  count?: number;
  max?: number;
  label?: string;
  backgroundColor?: string;
  textColor?: string;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
}

function formatCount(count = 0, max: number) {
  if (count <= 0) return '';
  return count > max ? `${max}+` : String(count);
}

export function AppBadge({
  variant = 'count',
  count,
  max = 99,
  label,
  backgroundColor,
  textColor,
  style,
  labelStyle,
}: AppBadgeProps) {
  const colors = useTheme();
  const isCount = variant === 'count';

  const text = isCount ? formatCount(count, max) : (label ?? '');
  if (!text) return null;

  return (
    <View
      accessibilityRole="text"
      style={[
        isCount ? styles.count : styles.tag,
        {
          backgroundColor: backgroundColor ?? (isCount ? colors.accent : colors.accentSoft),
        },
        style,
      ]}
    >
      <AppText
        variant={isCount ? 'badge' : 'caption'}
        color={isCount ? 'accentInk' : 'accent'}
        style={[textColor ? { color: textColor } : undefined, labelStyle]}
      >
        {text}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  count: {
    minWidth: Control.badge,
    height: Control.badge,
    paddingHorizontal: Control.badgePadding,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tag: {
    paddingHorizontal: Space.sm,
    paddingVertical: Space.xxs,
    borderRadius: Radius.full,
  },
});
