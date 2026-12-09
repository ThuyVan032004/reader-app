import { Picker } from '@react-native-picker/picker';
import { Platform, StyleSheet, type StyleProp, type TextStyle, View } from 'react-native';

import { Radius, Space, textStyles } from '@/constants';
import { useTheme } from '@/hooks';

const WHEEL_HEIGHT = Space.giant * 3;
const FIELD_MIN_HEIGHT = Space.giant;

export type AppPickerOption<T> = {
  label: string;
  value: T;
};

type AppPickerProps<T> = {
  options: readonly AppPickerOption<T>[];
  value: T;
  onChange: (value: T) => void;
  accessibilityLabel?: string;
  style?: StyleProp<TextStyle>;
};

export function AppPicker<T>({ options, value, onChange, accessibilityLabel, style }: AppPickerProps<T>) {
  const colors = useTheme();

  return (
    <View style={[styles.frame, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <Picker
        accessibilityLabel={accessibilityLabel}
        selectedValue={value}
        onValueChange={(next) => onChange(next)}
        itemStyle={{ color: colors.ink, fontSize: textStyles.body.fontSize }}
        dropdownIconColor={colors.inkMuted}
        style={[styles.picker, { color: colors.ink }, style]}
      >
        {options.map((option) => (
          <Picker.Item
            key={String(option.value)}
            label={option.label}
            value={option.value}
            color={option.value === value ? colors.accent : colors.ink}
          />
        ))}
      </Picker>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    borderRadius: Radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: Space.lg,
    overflow: 'hidden',
  },
  picker:
    Platform.OS === 'ios' ? { width: '100%', height: WHEEL_HEIGHT } : { width: '100%', minHeight: FIELD_MIN_HEIGHT },
});
