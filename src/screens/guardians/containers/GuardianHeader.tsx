import { View } from 'react-native';

import { AppText } from '@/components';

import { styles } from './styles';

export type GuardianHeaderProps = {
  remaining: number;
  max: number;
};

export function GuardianHeader({ remaining, max }: GuardianHeaderProps) {
  return (
    <View style={styles.header}>
      <AppText variant="label" color="inkMuted">
        The guardian den
      </AppText>
      <AppText variant="display">Ten companions,{'\n'}one streak.</AppText>
      <AppText variant="caption" color="inkMuted" style={{ fontWeight: '400' }}>
        Guardians join as your best streak grows — unlocks never revert. One keeps watch beside your {remaining}/{max}{' '}
        protection.
      </AppText>
    </View>
  );
}
