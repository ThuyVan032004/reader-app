import { View } from 'react-native';

import { AppText } from '@/components';

export function DenHeader() {
  return (
    <View>
      <AppText variant="headline">Meet the den</AppText>
      <AppText variant="caption" color="inkMuted" style={{ fontWeight: '500' }}>
        Tap a guardian for their story.
      </AppText>
    </View>
  );
}
