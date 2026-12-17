import { useSetAtom } from 'jotai';
import { View } from 'react-native';

import { AppAvatar, AppButton, AppCard, AppSwitch, AppText } from '@/components';
import { Space } from '@/constants';
import { useColorScheme, useTheme } from '@/hooks';
import { themePreferenceAtom } from '@/store';
import { styles } from './styles';

export interface AccountPanelProps {
  displayName: string;
  readingSince: string;
  onSignOut: () => void;
}

export function AccountPanel({ displayName, readingSince, onSignOut }: AccountPanelProps) {
  const colors = useTheme();
  const scheme = useColorScheme();
  const setPreference = useSetAtom(themePreferenceAtom);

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

      <AppCard style={styles.themeCard}>
        <View style={styles.themeRow}>
          <View style={styles.flex}>
            <AppText variant="bodyStrong">Dark mode</AppText>
            <AppText variant="caption" color="inkMuted" style={styles.themeCaption}>
              Switch the whole app between light and dark.
            </AppText>
          </View>
          <AppSwitch
            value={scheme === 'dark'}
            onChange={(on) => setPreference(on ? 'dark' : 'light')}
            accessibilityLabel="Dark mode"
          />
        </View>
      </AppCard>

      <AppButton label="Sign out" variant="danger" iconLeft="signOut" onPress={onSignOut} />
    </View>
  );
}
