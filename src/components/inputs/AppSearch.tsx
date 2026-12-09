import { Pressable, StyleSheet } from 'react-native';

import { Control, InputType, Radius, Space } from '@/constants';
import { useTheme } from '@/hooks';
import { AppIcon } from '../icons';
import { AppTextInput } from './AppTextInput';

export type AppSearchProps = {
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  accessibilityLabel?: string;
};

export function AppSearch({
  value,
  onChangeText,
  placeholder = 'Search',
  accessibilityLabel = 'Search',
}: AppSearchProps) {
  const colors = useTheme();

  return (
    <AppTextInput
      icon="search"
      iconSize={18}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      accessibilityLabel={accessibilityLabel}
      autoCapitalize="none"
      autoCorrect={false}
      returnKeyType="search"
      fieldStyle={styles.field}
      style={styles.input}
      trailing={
        value.length > 0 ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Clear search"
            onPress={() => onChangeText('')}
            hitSlop={10}
          >
            <AppIcon name="close" size={16} color={colors.inkMuted} />
          </Pressable>
        ) : null
      }
    />
  );
}

const styles = StyleSheet.create({
  field: {
    minHeight: Control.search,
    borderRadius: Radius.full,
    paddingHorizontal: Space.lg,
    gap: Space.sm,
  },
  input: {
    fontSize: InputType.search.fontSize,
    lineHeight: InputType.search.lineHeight,
    paddingVertical: Space.sm,
  },
});
