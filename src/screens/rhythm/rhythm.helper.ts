import { Borders, DEFAULT_READING_GOAL } from '@/constants';
import type { useTheme } from '@/hooks';
import type { ReadingGoalState } from '@/store';
import type { IconName } from '@/types';

import type { ReadingGoal, StreakDayStatus, StreakStatistics } from './types';

export interface DayVisual {
  backgroundColor: string;
  borderColor: string;
  borderWidth: number;
  color: string;
  icon?: IconName;
}

export type CalendarColors = ReturnType<typeof useTheme>;

export function formatWeekday(date: Date) {
  return date.toLocaleDateString('en-US', { weekday: 'short' });
}

export function dayLabel(day: { date: Date }) {
  return day.date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
}

export function visualFor(status: StreakDayStatus, colors: CalendarColors): DayVisual {
  switch (status) {
    case 'complete':
      return {
        backgroundColor: colors.sageSoft,
        borderColor: 'transparent',
        borderWidth: 0,
        color: colors.sage,
        icon: 'check',
      };
    case 'protected':
      return {
        backgroundColor: colors.amberSoft,
        borderColor: 'transparent',
        borderWidth: 0,
        color: colors.amber,
        icon: 'shield',
      };
    case 'missed':
      return {
        backgroundColor: colors.roseSoft,
        borderColor: 'transparent',
        borderWidth: 0,
        color: colors.rose,
        icon: 'close',
      };
    case 'pending':
      return {
        backgroundColor: 'transparent',
        borderColor: colors.accent,
        borderWidth: Borders.strong,
        color: colors.accent,
      };
    case 'future':
      return {
        backgroundColor: 'transparent',
        borderColor: colors.border,
        borderWidth: Borders.thin,
        color: colors.inkMuted,
      };
    case 'untracked':
    default:
      return {
        backgroundColor: 'transparent',
        borderColor: 'transparent',
        borderWidth: 0,
        color: colors.inkMuted,
      };
  }
}

export function formatMinutes(minutes: number) {
  if (minutes < 1) return `${Math.round(minutes * 60)} sec`;
  return `${minutes} min`;
}

export function describeGoal(stats: Pick<StreakStatistics, 'hasMetWeeklyGoal' | 'weekDaysRead'>, goal: ReadingGoal) {
  if (stats.hasMetWeeklyGoal) return 'Weekly goal met.';
  const daysToGo = goal.daysPerWeek - stats.weekDaysRead;
  return `${stats.weekDaysRead} of ${goal.daysPerWeek} reading days — ${daysToGo} to go this week.`;
}

export function resolveReadingGoal(state: ReadingGoalState) {
  if (state.status === 'ready') return { goal: state.goal, weekDaysRead: state.weekDaysRead };
  return { goal: DEFAULT_READING_GOAL, weekDaysRead: 0 };
}

export function weeklyGoalStatistics(weekDaysRead: number, goal: ReadingGoal) {
  return {
    weekDaysRead,
    weeklyGoalProgress: Math.min(1, weekDaysRead / goal.daysPerWeek),
    hasMetWeeklyGoal: weekDaysRead >= goal.daysPerWeek,
  };
}

export const RhythmMetrics = {
  streakNumberSize: 44,
  streakNumberLeading: 48,
  streakUnitSize: 22,
  streakUnitLeading: 26,
  pillPaddingX: 6,
  monthLabelMinWidth: 64,
  monthIcon: 14,
  weekGap: 3,
  dayGlyph: 8,
  legendGap: 14,
  noteLeading: 17,
  weekdaySize: 10,
  weekdayLeading: 12,
  dayCellHeight: 30,
  dayStackGap: 1,
  dayNumberSize: 13,
  dayNumberLeading: 15,
  outsideDayOpacity: 0.32,
  swatchSize: 15,
  swatchCornerRadius: 3,
  flameRingOpacity: 0.32,
  flameMutedRingOpacity: 0.18,
} as const;
