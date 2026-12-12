import { useState, type ReactNode } from 'react';
import { Controller, useFormContext, type FieldValues, type RegisterOptions } from 'react-hook-form';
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

export interface AppTextInputProps extends Omit<TextInputProps, 'onChangeText' | 'onBlur' | 'onFocus' | 'value'> {
  readonly name: string;
  readonly rules?: Omit<
    RegisterOptions<FieldValues, string>,
    'disabled' | 'valueAsNumber' | 'valueAsDate' | 'setValueAs'
  >;
  readonly label?: string;
  readonly icon?: IconName;
  readonly iconSize?: number;
  readonly hint?: string;
  readonly trailing?: ReactNode;
  readonly fieldStyle?: StyleProp<ViewStyle>;
}

export function AppTextInput({
  name,
  rules,
  label,
  icon,
  iconSize = 19,
  hint,
  trailing,
  fieldStyle,
  secureTextEntry,
  style,
  ...rest
}: AppTextInputProps) {
  const colors = useTheme();
  const { control } = useFormContext();
  const [focused, setFocused] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const isPassword = Boolean(secureTextEntry);

  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => {
        const state = error ? 'error' : focused ? 'focused' : 'idle';
        const helper = error?.message || hint;
        return (
          <View>
            {label ? (
              <AppText variant="smallStrong" color="inkSoft" style={styles.label}>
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
                onFocus={() => setFocused(true)}
                onBlur={() => {
                  setFocused(false);
                  onBlur();
                }}
                onChangeText={onChange}
                value={value}
              />
              {isPassword ? (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={revealed ? 'Hide password' : 'Show password'}
                  onPress={() => setRevealed((current) => !current)}
                  hitSlop={10}
                >
                  <AppIcon name={revealed ? 'eyeOff' : 'eye'} size={19} color={colors.inkMuted} />
                </Pressable>
              ) : null}
              {trailing}
            </View>
            {helper ? (
              <AppText variant="caption" color={error ? 'danger' : 'inkMuted'} style={styles.helper}>
                {helper}
              </AppText>
            ) : null}
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  label: {
    marginBottom: Space.sm,
  },
  helper: {
    marginTop: Space.xs,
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
