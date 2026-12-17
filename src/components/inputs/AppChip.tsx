import { Borders, chipStyles, Control, Opacity, Radius, Space } from '@/constants';
import { useTheme } from '@/hooks';
import { ChipTone } from '@/types';
import { Pressable, StyleSheet } from 'react-native';
import { AppText } from '../texts';

interface AppChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  tone?: ChipTone;
}

export function AppChip({ label, selected, onPress, tone = 'neutral' }: AppChipProps) {
  const colors = useTheme();
  const toneStyle = chipStyles(colors)[tone];

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [
        styles.chip,
        {
          backgroundColor: selected ? toneStyle.color : toneStyle.background,
          borderColor: selected ? toneStyle.color : colors.border,
        },
        pressed && styles.pressed,
      ]}
    >
      <AppText variant="smallStrong" style={{ color: selected ? colors.accentInk : toneStyle.color }}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: Control.chip,
    paddingHorizontal: Space.lg,
    borderRadius: Radius.full,
    borderWidth: Borders.thin,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: Opacity.pressedChip,
  },
});
