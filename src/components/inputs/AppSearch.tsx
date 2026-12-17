import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { Control, InputType, Radius, Space, inputStyles } from '@/constants';
import { useTheme } from '@/hooks';
import { AppIcon } from '../icons';

export interface AppSearchProps {
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  accessibilityLabel?: string;
}

export function AppSearch({
  value,
  onChangeText,
  placeholder = 'Search',
  accessibilityLabel = 'Search',
}: AppSearchProps) {
  const colors = useTheme();
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.wrapper}>
      <View
        style={[
          styles.field,
          { backgroundColor: colors.surfaceSunken },
          inputStyles(colors)[focused ? 'focused' : 'idle'],
        ]}
      >
        <AppIcon name="search" size={18} color={focused ? colors.accent : colors.inkMuted} />
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          accessibilityLabel={accessibilityLabel}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="search"
          secureTextEntry={false}
          placeholderTextColor={colors.inkMuted}
          selectionColor={colors.accent}
          style={[styles.input, { color: colors.ink }]}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
        {value.length > 0 ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Clear search"
            onPress={() => onChangeText('')}
            hitSlop={10}
          >
            <AppIcon name="close" size={16} color={colors.inkMuted} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: Space.sm,
  },
  field: {
    minHeight: Control.search,
    borderRadius: Radius.md,
    paddingHorizontal: Space.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space.sm,
  },
  input: {
    flex: 1,
    fontSize: InputType.search.fontSize,
    lineHeight: InputType.search.lineHeight,
    paddingVertical: Space.sm,
  },
});
