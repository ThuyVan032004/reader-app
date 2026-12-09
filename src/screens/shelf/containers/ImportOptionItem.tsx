import { View } from 'react-native';

import { AppBadge, AppIcon, AppPressable, AppText } from '@/components';
import { Space } from '@/constants';
import { useTheme } from '@/hooks';
import type { IconName } from '@/types';
import { styles } from './styles';

export type ImportOptionItemProps = {
  icon: IconName;
  title: string;
  body: string;
  onPress: () => void;
  disabled?: boolean;
  badge?: string;
};

export function ImportOptionItem({ icon, title, body, onPress, disabled = false, badge }: ImportOptionItemProps) {
  const colors = useTheme();
  return (
    <AppPressable
      accessibilityLabel={title}
      disabled={disabled}
      onPress={onPress}
      style={[
        styles.importOption,
        {
          backgroundColor: colors.surfaceSunken,
          borderColor: colors.border,
        },
      ]}
    >
      <View style={[styles.importOptionIcon, { backgroundColor: colors.surface }]}>
        <AppIcon name={icon} size={Space.lg + Space.sm} color={colors.accent} />
      </View>
      <View style={styles.flex}>
        <AppText variant="bodyStrong">{title}</AppText>
        <AppText variant="caption" color="inkMuted">
          {body}
        </AppText>
      </View>
      {badge ? (
        <AppBadge variant="tag" label={badge} />
      ) : (
        <AppIcon name="forward" size={Space.sm + Space.xs + Space.xs} color={colors.inkMuted} />
      )}
    </AppPressable>
  );
}
