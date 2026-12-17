import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Borders, Control, Fonts, Radius, Shadows, Space, TabType } from '@/constants';
import { useTheme } from '@/hooks';
import { IconName } from '@/types';
import { AppPressable } from '../buttons';
import { AppIcon } from '../icons';
import { AppText } from '../texts';

export interface AppTabBarItem {
  key: string;
  label: string;
  icon: IconName;
  selected: boolean;
  onPress: () => void;
}

export function AppTabBar({ items }: { items: AppTabBarItem[] }) {
  const colors = useTheme();
  const insets = useSafeAreaInsets();
  const bottom = insets.bottom > Space.huge ? insets.bottom + Space.sm : Space.xl;

  return (
    <View style={[styles.bar, { bottom, backgroundColor: colors.surface, borderColor: colors.border }]}>
      {items.map((item) => (
        <AppPressable
          key={item.key}
          accessibilityLabel={item.label}
          accessibilityState={{ selected: item.selected }}
          onPress={item.onPress}
          style={styles.slot}
        >
          <View style={[styles.item, item.selected && { backgroundColor: colors.accentSoft }]}>
            <AppIcon name={item.icon} size={Control.tabIcon} color={item.selected ? colors.accent : colors.inkMuted} />
            <AppText
              style={[
                styles.label,
                { color: item.selected ? colors.accent : colors.inkMuted, fontWeight: item.selected ? '700' : '500' },
              ]}
            >
              {item.label}
            </AppText>
          </View>
        </AppPressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: Space.lg,
    right: Space.lg,
    height: Control.tabBar,
    borderRadius: Radius.full,
    borderWidth: Borders.thin,
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingTop: Space.sm,
    ...Shadows.floating,
  },
  slot: {
    flex: 1,
    alignItems: 'center',
  },
  item: {
    width: Control.tabItemWidth,
    height: Control.tabItemHeight,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: Space.sm,
    gap: Space.xxs,
  },
  label: {
    fontFamily: Fonts.sans,
    fontSize: TabType.fontSize,
    lineHeight: TabType.lineHeight,
    letterSpacing: TabType.letterSpacing,
  },
});
