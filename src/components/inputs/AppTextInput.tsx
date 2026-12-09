import { useState, type ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';

import { Control, InputType, Radius, Space, inputStyles } from '@/constants';
import { useTheme } from '@/hooks';
import { IconName } from '@/types/components';
import { AppIcon } from '../icons';
import { AppText } from '../texts';

type AppTextInputProps = TextInputProps & {
  label?: string;
  icon?: IconName;
  iconSize?: number;
  error?: string;
  hint?: string;
  trailing?: ReactNode;
  fieldStyle?: StyleProp<ViewStyle>;
};

export function AppTextInput({
  label,
  icon,
  iconSize = 19,
  error,
  hint,
  trailing,
  fieldStyle,
  secureTextEntry,
  style,
  onFocus,
  onBlur,
  ...rest
}: AppTextInputProps) {
  const colors = useTheme();
  const [focused, setFocused] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const isPassword = Boolean(secureTextEntry);
  const state = error ? 'error' : focused ? 'focused' : 'idle';
  const helper = error || hint;

  return (
    <View style={styles.wrapper}>
      {label ? (
        <AppText variant="smallStrong" color="inkSoft">
          {label}
        </AppText>
      ) : null}
      <View style={[styles.field, { backgroundColor: colors.surface }, inputStyles(colors)[state], fieldStyle]}>
        {icon ? <AppIcon name={icon} size={iconSize} color={focused ? colors.accent : colors.inkMuted} /> : null}
        <TextInput
          {...rest}
          secureTextEntry={isPassword && !revealed}
          placeholderTextColor={colors.inkMuted}
          selectionColor={colors.accent}
          style={[styles.input, { color: colors.ink }, style]}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
        />
        {isPassword ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={revealed ? 'Hide password' : 'Show password'}
            onPress={() => setRevealed((value) => !value)}
            hitSlop={10}
          >
            <AppIcon name={revealed ? 'eyeOff' : 'eye'} size={19} color={colors.inkMuted} />
          </Pressable>
        ) : null}
        {trailing}
      </View>
      {helper ? (
        <AppText variant="caption" color={error ? 'danger' : 'inkMuted'}>
          {helper}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: Space.sm,
  },
  field: {
    minHeight: Control.field,
    borderRadius: Radius.md,
    paddingHorizontal: Space.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space.md,
  },
  input: {
    flex: 1,
    fontSize: InputType.field.fontSize,
    lineHeight: InputType.field.lineHeight,
    paddingVertical: Space.md,
  },
});
