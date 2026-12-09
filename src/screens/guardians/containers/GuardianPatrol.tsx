import { useState } from 'react';
import { View } from 'react-native';

import { AppSwitch, AppText } from '@/components';
import { useTheme } from '@/hooks';

import { styles } from './styles';

export function GuardianPatrol() {
  const colors = useTheme();
  const [enabled, setEnabled] = useState(true);

  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={styles.reminderRow}>
        <View style={styles.flex}>
          <AppText variant="bodyStrong">Guardian patrol</AppText>
          <AppText variant="caption" color="inkMuted">
            A soft nudge to read and keep your streak going.
          </AppText>
        </View>
        <AppSwitch value={enabled} onChange={setEnabled} accessibilityLabel="Guardian patrol" />
      </View>
    </View>
  );
}
