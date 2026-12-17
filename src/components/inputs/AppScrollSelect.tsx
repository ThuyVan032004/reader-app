import { PanResponder, StyleSheet, View } from 'react-native';

import { Borders, Control, Fonts, Opacity, Radius, ScrollSelectType, Space } from '@/constants';
import { useTheme } from '@/hooks';
import { AppPressable } from '../buttons';
import { AppIcon } from '../icons';
import { AppText } from '../texts';

export interface AppScrollSelectOption<T> {
  label: string;
  value: T;
}

interface AppScrollSelectProps<T> {
  options: readonly AppScrollSelectOption<T>[];
  value: T;
  onChange: (value: T) => void;
  accessibilityLabel?: string;
}

export function AppScrollSelect<T>({ options, value, onChange, accessibilityLabel }: AppScrollSelectProps<T>) {
  const colors = useTheme();
  const index = Math.max(
    0,
    options.findIndex((option) => option.value === value)
  );
  const previous = options[index - 1];
  const current = options[index];
  const next = options[index + 1];

  const selectPrevious = () => {
    if (previous) onChange(previous.value);
  };
  const selectNext = () => {
    if (next) onChange(next.value);
  };

  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponder: (_, gesture) => Math.abs(gesture.dy) > Space.sm,
    onMoveShouldSetPanResponderCapture: (_, gesture) => Math.abs(gesture.dy) > Space.sm,
    onPanResponderTerminationRequest: () => false,
    onPanResponderRelease: (_, gesture) => {
      if (gesture.dy <= -Space.xl) selectNext();
      else if (gesture.dy >= Space.xl) selectPrevious();
    },
  });

  const sideText = [styles.side, { color: colors.inkMuted }];

  return (
    <View
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ text: current?.label }}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={(event) => {
        if (event.nativeEvent.actionName === 'increment') selectNext();
        if (event.nativeEvent.actionName === 'decrement') selectPrevious();
      }}
      style={[styles.box, { borderColor: colors.border, backgroundColor: colors.surfaceSunken }]}
      {...panResponder.panHandlers}
    >
      <View style={styles.rows}>
        <AppText style={sideText}>{previous?.label ?? ''}</AppText>
        <AppText style={[styles.current, { color: colors.ink }]}>{current?.label ?? ''}</AppText>
        <AppText style={[sideText, styles.nextRow]}>{next?.label ?? ''}</AppText>
      </View>
      <AppPressable
        accessibilityLabel="Previous option"
        disabled={!previous}
        onPress={selectPrevious}
        style={[styles.half, styles.topHalf]}
      >
        <AppIcon name="up" size={Control.scrollSelectIcon} color={colors.inkMuted} style={styles.upIcon} />
      </AppPressable>
      <AppPressable
        accessibilityLabel="Next option"
        disabled={!next}
        onPress={selectNext}
        style={[styles.half, styles.bottomHalf]}
      >
        <AppIcon name="down" size={Control.scrollSelectIcon} color={colors.inkMuted} style={styles.downIcon} />
      </AppPressable>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    height: Control.scrollSelect,
    borderRadius: Radius.md,
    borderWidth: Borders.thin,
  },
  rows: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    paddingTop: Space.xs + Space.xxs,
  },
  side: {
    fontFamily: Fonts.sans,
    fontSize: ScrollSelectType.side.fontSize,
    lineHeight: ScrollSelectType.side.lineHeight,
    fontWeight: '400',
    opacity: Opacity.faint,
  },
  current: {
    marginTop: Space.xs + Space.xxs,
    fontFamily: Fonts.sans,
    fontSize: ScrollSelectType.current.fontSize,
    lineHeight: ScrollSelectType.current.lineHeight,
    fontWeight: '600',
  },
  nextRow: {
    marginTop: Space.xxs,
  },
  half: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: Control.scrollSelect / 2,
  },
  topHalf: {
    top: 0,
  },
  bottomHalf: {
    bottom: 0,
  },
  upIcon: {
    position: 'absolute',
    right: Space.sm + Space.xxs,
    top: Space.sm,
  },
  downIcon: {
    position: 'absolute',
    right: Space.sm + Space.xxs,
    top: Space.xl,
  },
});
