import { View } from 'react-native';

import { AppButton, AppIcon, AppProgressBar, AppText } from '@/components';
import { RhythmControl } from '@/constants';

import { useTheme } from '@/hooks';
import type { ReadingGoal, StreakStatistics } from '../types';
import { describeGoal, formatMinutes } from '../rhythm.helper';
import { styles } from './styles';

/** The weekly goal rail, the goal sentence, and the read CTA. */
export function StreakGoal({ stats, goal }: { stats: StreakStatistics; goal: ReadingGoal }) {
  const colors = useTheme();

  function openShelf() {
    // Dev UI: no navigation.
  }

  return (
    <>
      <View style={styles.goalRow}>
        <View style={styles.flex}>
          <AppProgressBar
            progress={stats.weeklyGoalProgress}
            height={6}
            fillColor={stats.hasMetWeeklyGoal ? colors.sage : colors.accent}
          />
        </View>
        <AppIcon
          name={stats.hasMetWeeklyGoal ? 'checkCircle' : 'circle'}
          size={20}
          color={stats.hasMetWeeklyGoal ? colors.sage : colors.inkMuted}
        />
      </View>

      <View style={styles.goalCopy}>
        <AppText variant="smallStrong">{describeGoal(stats, goal)}</AppText>
        <AppText variant="caption" color="inkMuted">
          {`Weekly goal · ${goal.daysPerWeek} reading days · ${formatMinutes(goal.dailyMinutes)} a day`}
        </AppText>
      </View>

      <AppButton
        label={stats.hasMetWeeklyGoal ? 'Keep the rhythm' : 'Read for 5 min'}
        iconLeft="book"
        onPress={openShelf}
        variant={stats.hasMetWeeklyGoal ? 'soft' : 'primary'}
        size={RhythmControl.cta}
      />
    </>
  );
}
