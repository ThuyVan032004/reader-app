import { Borders } from '@/constants';
import type { useTheme } from '@/hooks';
import type { IconName } from '@/types';

import type { StreakDayStatus } from './types';

export type DayVisual = {
  backgroundColor: string;
  borderColor: string;
  borderWidth: number;
  color: string;
  icon?: IconName;
};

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

export function describeGoal(stats: { hasMetWeeklyGoal: boolean }, _goal: { daysPerWeek: number }) {
  return stats.hasMetWeeklyGoal ? 'Weekly goal met.' : '3 of 5 reading days — 2 to go this week.';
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
