import { View } from 'react-native';

import { AppIcon, AppPressable, AppText } from '@/components';
import { useTheme } from '@/hooks';

import type { Guardian } from '../types';
import { GuardianAvatar } from './GuardianAvatar';
import { unlockStatus } from '../guardians.helper';
import { styles } from './styles';

export interface DenCellProps {
  guardian: Guardian;
  isActive: boolean;
  bestStreak: number;
}

export function DenCell({ guardian, isActive, bestStreak }: DenCellProps) {
  const colors = useTheme();
  const status = unlockStatus(guardian, bestStreak);

  return (
    <AppPressable
      accessibilityLabel={
        status.unlocked
          ? `${guardian.name}, ${guardian.species}. ${guardian.ability}.`
          : `${guardian.name}, locked until a ${guardian.unlockAt}-day best streak.`
      }
      accessibilityState={{ selected: isActive }}
      disabled={!status.unlocked}
      style={[
        styles.cell,
        {
          backgroundColor: colors.surface,
          borderColor: isActive ? colors.amber : colors.border,
        },
        isActive && styles.cellActive,
      ]}
    >
      <GuardianAvatar id={guardian.id} size={52} paused={!status.unlocked || !isActive} style={styles.cellAvatar} />
      <View style={styles.cellNameRow}>
        <AppText variant="smallStrong">{guardian.name}</AppText>
        {!status.unlocked ? <AppIcon name="lock" size={11} color={colors.inkMuted} /> : null}
      </View>
      <AppText variant="caption" color="inkMuted" style={[styles.cellSpecies, { fontWeight: '400' }]}>
        {status.unlocked ? guardian.species : `${guardian.unlockAt}-day streak`}
      </AppText>
      {isActive ? (
        <AppText variant="caption" style={[styles.cellWatch, { color: colors.amber, fontWeight: '400' }]}>
          On watch
        </AppText>
      ) : null}
    </AppPressable>
  );
}
