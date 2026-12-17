import NativeSegmentedControl, { type SegmentedControlProps } from '@react-native-segmented-control/segmented-control';
import type { ComponentType } from 'react';

import { Control, Radius, Space, textStyles } from '@/constants';
import { useTheme } from '@/hooks';

// Package typings lose `props` under React 19 types (TS2607/TS2786).
const SegmentedControl = NativeSegmentedControl as unknown as ComponentType<SegmentedControlProps>;

interface AppSegmentedControlProps {
  values: readonly string[];
  selectedIndex: number;
  onChange: (index: number) => void;
  accessibilityLabel?: string;
}

export function AppSegmentedControl({ values, selectedIndex, onChange, accessibilityLabel }: AppSegmentedControlProps) {
  const colors = useTheme();
  const label = textStyles.smallStrong;

  const font = {
    fontFamily: label.fontFamily,
    fontSize: label.fontSize,
    fontWeight: label.fontWeight,
  };

  return (
    <SegmentedControl
      accessibilityLabel={accessibilityLabel}
      values={[...values]}
      selectedIndex={selectedIndex}
      onChange={(event) => onChange(event.nativeEvent.selectedSegmentIndex)}
      backgroundColor={colors.surfaceSunken}
      tintColor={colors.surface}
      fontStyle={{ ...font, color: colors.inkMuted }}
      activeFontStyle={{ ...font, color: colors.ink }}
      sliderStyle={{
        borderRadius: Radius.full,
        top: Space.xs,
        bottom: Space.xs,
        borderWidth: 0,
        elevation: 0,
        shadowOpacity: 0,
      }}
      style={{
        height: Control.segmented,
        paddingHorizontal: Space.xxs,
        borderRadius: Radius.full,
        backgroundColor: colors.surfaceSunken,
      }}
    />
  );
}
