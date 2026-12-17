import { StyleSheet, View } from 'react-native';
import { AppButton, AppIcon, AppLayout, AppText } from '@/components';
import { Radius, Space } from '@/constants';
import { useTheme } from '@/hooks';

interface BootErrorScreenProps {
  retrying: boolean;
  failedAgain: boolean;
  onRetry: () => void;
}

export function BootErrorScreen({ retrying, failedAgain, onRetry }: BootErrorScreenProps) {
  const colors = useTheme();

  return (
    <AppLayout scroll={false} contentContainerStyle={styles.center}>
      <View style={[styles.mark, { backgroundColor: colors.accentSoft }]}>
        <AppIcon name="book" size={BootErrorMetrics.markIconSize} color={colors.accent} />
      </View>
      <AppText variant="title" color="ink" accessibilityRole="header" style={styles.title}>
        Your shelf didn&apos;t open.
      </AppText>
      <AppText variant="body" color="inkSoft" style={styles.body}>
        Margin couldn&apos;t get its storage ready on this device. Nothing on your shelf was changed.
      </AppText>
      <AppButton
        variant="primary"
        label={retrying ? 'Trying again…' : 'Try again'}
        disabled={retrying}
        accessibilityState={{ busy: retrying }}
        style={styles.button}
        onPress={onRetry}
      />
      {failedAgain ? (
        <AppText variant="small" color="inkSoft" accessibilityLiveRegion="polite" style={styles.guidance}>
          Still not opening. Close Margin fully and open it again. If that doesn&apos;t help, check that your phone has
          free storage.
        </AppText>
      ) : null}
    </AppLayout>
  );
}

const BootErrorMetrics = { markSize: 44, markIconSize: 22 } as const;

const styles = StyleSheet.create({
  center: {
    justifyContent: 'center',
  },
  mark: {
    width: BootErrorMetrics.markSize,
    height: BootErrorMetrics.markSize,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    marginTop: Space.xxl,
  },
  body: {
    marginTop: Space.sm,
  },
  button: {
    marginTop: Space.xxxl,
  },
  guidance: {
    marginTop: Space.md,
  },
});
