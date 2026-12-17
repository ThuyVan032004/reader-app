import { Switch } from 'react-native';

import { useTheme } from '@/hooks';

interface AppSwitchProps {
  value: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
  accessibilityLabel?: string;
}

export function AppSwitch({ value, onChange, disabled, accessibilityLabel }: AppSwitchProps) {
  const colors = useTheme();

  return (
    <Switch
      value={value}
      onValueChange={onChange}
      disabled={disabled}
      accessibilityLabel={accessibilityLabel}
      trackColor={{ false: colors.surfaceSunken, true: colors.amberSoft }}
      thumbColor={value ? colors.amber : colors.inkMuted}
    />
  );
}
