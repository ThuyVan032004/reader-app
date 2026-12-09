import { View } from 'react-native';

import { AppAvatar, AppButton, AppText } from '@/components';
import { Space } from '@/constants';
import { useTheme } from '@/hooks';
import { styles } from './styles';

export type AccountPanelProps = {
  displayName: string;
  readingSince: string;
  onGoals: () => void;
  onSignOut: () => void;
};

export function AccountPanel({ displayName, readingSince, onGoals, onSignOut }: AccountPanelProps) {
  const colors = useTheme();

  return (
    <View style={styles.accountPanel}>
      <View style={[styles.accountRow, { borderColor: colors.border }]}>
        <AppAvatar name={displayName} size={Space.xl + Space.lg} />
        <View style={styles.flex}>
          <AppText variant="bodyStrong">{displayName}</AppText>
          <AppText variant="caption" color="inkMuted">
            Reading since {readingSince}
          </AppText>
        </View>
      </View>

      <AppButton label="Reading rhythm & goals" variant="secondary" iconLeft="flame" onPress={onGoals} />
      <AppButton label="Sign out" variant="danger" iconLeft="signOut" onPress={onSignOut} />
    </View>
  );
}
