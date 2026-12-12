import { useState } from 'react';
import { View } from 'react-native';

import { AppCard, AppSwitch, AppText } from '@/components';

import { styles } from './styles';

export function GuardianPatrol() {
  const [enabled, setEnabled] = useState(true);

  return (
    <AppCard style={styles.patrolCard}>
      <View style={styles.reminderRow}>
        <View style={styles.flex}>
          <AppText variant="bodyStrong">Guardian patrol</AppText>
          <AppText variant="caption" color="inkMuted" style={styles.patrolCaption}>
            A soft nudge to read and keep your streak going.
          </AppText>
        </View>
        <AppSwitch value={enabled} onChange={setEnabled} accessibilityLabel="Guardian patrol" />
      </View>
    </AppCard>
  );
}
