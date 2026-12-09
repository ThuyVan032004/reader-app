import { View } from 'react-native';

import { AppText } from '@/components';

import { styles } from './styles';

export function DenHeader() {
  return (
    <View style={styles.denHeader}>
      <AppText variant="headline">Meet the den</AppText>
      <AppText variant="caption" color="inkMuted" style={{ fontWeight: '500' }}>
        Tap a guardian for their story.
      </AppText>
    </View>
  );
}
