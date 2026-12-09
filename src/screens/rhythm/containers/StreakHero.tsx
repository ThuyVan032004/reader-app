import { View } from 'react-native';

import { AppIcon, AppText } from '@/components';
import { PillType } from '@/constants';

import { StreakFlame } from './StreakFlame';

import { useTheme } from '@/hooks';
import { ACTIVE_GUARDIAN } from '../mocks';
import type { StreakStatistics } from '../types';

import { styles } from './styles';

/** The flame, the current streak, and the protection/guardian pills. */
export function StreakHero({ stats }: { stats: StreakStatistics }) {
  const colors = useTheme();
  const guardian = ACTIVE_GUARDIAN;

  return (
    <View style={styles.summaryTop}>
      <StreakFlame size={62} muted={stats.currentStreak === 0} />
      <View style={styles.summaryCopy}>
        <AppText variant="label" color="accent">
          Current streak
        </AppText>
        <View style={styles.streakNumberRow}>
          <AppText variant="display" style={styles.streakNumber}>
            {stats.currentStreak}
          </AppText>
          <AppText variant="title" style={styles.streakUnit}>
            {stats.currentStreak === 1 ? 'day' : 'days'}
          </AppText>
        </View>
        <AppText variant="caption" color="inkMuted">
          Best {stats.bestStreak} · {stats.totalReadDays} reading days
        </AppText>
        <View style={styles.pillRow}>
          <View style={[styles.pill, { backgroundColor: colors.amberSoft, borderColor: colors.border }]}>
            <AppIcon name="shield" size={12} color={stats.shieldRemaining > 0 ? colors.amber : colors.inkMuted} />
            <AppText
              variant="caption"
              color="inkMuted"
              style={{
                fontSize: PillType.fontSize,
                color: stats.shieldRemaining > 0 ? colors.amber : colors.inkMuted,
              }}
            >
              {stats.shieldRemaining}/{stats.shieldMax} streak protection
            </AppText>
          </View>

          {guardian ? (
            <View
              style={[
                styles.pill,
                {
                  backgroundColor: colors.sageSoft,
                  borderColor: colors.border,
                },
              ]}
            >
              <AppIcon name="paw" size={12} color={colors.sage} />
              <AppText variant="caption" color="sage" numberOfLines={1} style={{ fontSize: PillType.fontSize }}>
                {guardian.name} · {guardian.ability}
              </AppText>
            </View>
          ) : null}
        </View>
      </View>
    </View>
  );
}
