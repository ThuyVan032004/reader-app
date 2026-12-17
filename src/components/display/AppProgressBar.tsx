import { StyleSheet, View } from 'react-native';
import { Radius } from '@/constants';
import { useTheme } from '@/hooks/useTheme';

interface AppProgressBarProps {
  progress: number;
  height?: number;
  fillColor?: string;
  trackColor?: string;
}

export function AppProgressBar({ progress, height = 6, fillColor: color, trackColor }: AppProgressBarProps) {
  const colors = useTheme();
  const clamped = Math.min(1, Math.max(0, progress));

  return (
    <View
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clamped * 100) }}
      style={[styles.track, { height, backgroundColor: trackColor ?? colors.progressTrack, borderRadius: height }]}
    >
      <View
        style={[
          styles.fill,
          {
            width: `${clamped * 100}%`,
            backgroundColor: color ?? colors.accent,
            borderRadius: height,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    overflow: 'hidden',
    borderRadius: Radius.full,
  },
  fill: {
    height: '100%',
  },
});
