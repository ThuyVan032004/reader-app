import { StyleSheet, View } from 'react-native';

import { AppIcon } from '@/components';
import { Borders } from '@/constants';

import { useTheme } from '@/hooks';

import { RhythmMetrics } from '../rhythm.helper';

interface StreakFlameProps {
  size?: number;
  muted?: boolean;
}

export function StreakFlame({ size = 72, muted = false }: StreakFlameProps) {
  const colors = useTheme();
  const iconColor = muted ? colors.inkMuted : colors.accent;

  return (
    <View
      accessibilityLabel={muted ? 'Streak paused' : 'Active reading streak'}
      style={[
        styles.wrap,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: muted ? colors.surfaceSunken : colors.accentSoft,
        },
      ]}
    >
      <View
        style={[
          styles.ring,
          {
            width: size * 0.78,
            height: size * 0.78,
            borderRadius: size,
            borderColor: iconColor,
          },
          muted && styles.mutedRing,
        ]}
      />
      <AppIcon name="flame" size={size * 0.44} color={iconColor} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    borderWidth: Borders.thin,
    opacity: RhythmMetrics.flameRingOpacity,
  },
  mutedRing: {
    opacity: RhythmMetrics.flameMutedRingOpacity,
  },
});
