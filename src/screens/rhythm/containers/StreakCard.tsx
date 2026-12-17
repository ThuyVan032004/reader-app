import { AppCard } from '@/components';

import { StreakCalendar } from './StreakCalendar';
import { StreakGoal } from './StreakGoal';
import { StreakHero } from './StreakHero';
import { styles } from './styles';

import type { ReadingGoal, StreakStatistics } from '../types';

export interface StreakCardProps {
  stats: StreakStatistics;
  goal: ReadingGoal;
}

export function StreakCard({ stats, goal }: StreakCardProps) {
  return (
    <AppCard style={styles.card}>
      <StreakHero stats={stats} />
      <StreakCalendar />
      <StreakGoal stats={stats} goal={goal} />
    </AppCard>
  );
}
