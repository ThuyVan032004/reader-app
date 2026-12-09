import { View } from 'react-native';

import { AppIcon, AppPressable, AppText } from '@/components';
import { PillType } from '@/constants';
import { useTheme } from '@/hooks';

import type { Guardian } from '../types';
import { GuardianAvatar } from './GuardianAvatar';
import { styles } from './styles';

export type GuardianHeroProps = {
  guardian: Guardian;
};

export function GuardianHero({ guardian }: GuardianHeroProps) {
  const colors = useTheme();

  return (
    <View style={[styles.hero, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <AppPressable accessibilityLabel={`${guardian.name}, on watch`} style={styles.heroInner}>
        <GuardianAvatar id={guardian.id} size={120} style={styles.heroAvatar} />
        <View style={styles.heroCopy}>
          <AppText variant="headline">{guardian.name}</AppText>
          <AppText variant="caption" color="inkMuted">
            {guardian.species} · on watch
          </AppText>
          <View style={[styles.abilityChip, { backgroundColor: colors.amberSoft }]}>
            <AppIcon name="shield" size={12} color={colors.amber} />
            <AppText variant="caption" style={{ color: colors.amber, fontSize: PillType.fontSize, fontWeight: '400' }}>
              {guardian.ability}
            </AppText>
          </View>
          <AppText variant="small" color="inkSoft">
            {guardian.abilityText}
          </AppText>
          <AppText variant="quote" style={styles.devotion}>
            “{guardian.devotion}”
          </AppText>
        </View>
      </AppPressable>
    </View>
  );
}
