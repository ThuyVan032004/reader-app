import { View } from 'react-native';

import { AppBadge, AppIcon, AppPressable, AppText } from '@/components';
import { Control } from '@/constants';
import { useTheme } from '@/hooks';
import type { IconName } from '@/types';
import { ShelfMetrics } from '../shelf.helper';
import { styles } from './styles';

export interface ImportOptionItemProps {
  icon: IconName;
  title: string;
  body: string;
  onPress: () => void;
  disabled?: boolean;
  badge?: string;
}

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
        <AppIcon name={icon} size={ShelfMetrics.importIcon} color={colors.accent} />
      </View>
      <View style={styles.importCopy}>
        <AppText variant="bodyStrong">{title}</AppText>
        <AppText variant="caption" color="inkMuted" style={styles.importBody}>
          {body}
        </AppText>
      </View>
      {badge ? (
        <AppBadge variant="tag" label={badge} />
      ) : (
        <AppIcon name="forward" size={Control.buttonIcon} color={colors.inkMuted} />
      )}
    </AppPressable>
  );
}
