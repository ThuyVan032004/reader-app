import { StyleSheet } from 'react-native';

import { Radius, Space } from '@/constants';

import { RhythmMetrics } from '../rhythm.helper';

export const styles = StyleSheet.create({
  page: {
    gap: Space.md,
    paddingTop: Space.xxs,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: Space.lg,
  },
  headerCopy: {
    flex: 1,
    gap: Space.xs,
  },
  card: {
    borderRadius: Radius.xxl,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Space.sm,
  },
  flex: {
    flex: 1,
  },
  summaryTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space.md,
  },
  summaryCopy: {
    flex: 1,
    gap: Space.xxs,
  },
  streakNumberRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: Space.sm,
  },
  streakNumber: {
    fontSize: RhythmMetrics.streakNumberSize,
    lineHeight: RhythmMetrics.streakNumberLeading,
  },
  streakUnit: {
    fontSize: RhythmMetrics.streakUnitSize,
    lineHeight: RhythmMetrics.streakUnitLeading,
  },
  pillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: Space.xs,
    marginTop: Space.xxs,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: RhythmMetrics.pillGap,
    paddingHorizontal: Space.xs,
    paddingVertical: Space.xxs,
    borderRadius: Radius.full,
    borderWidth: StyleSheet.hairlineWidth,
  },
  goalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space.md,
  },
  goalCopy: {
    gap: Space.xxs,
  },
  monthNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Space.xs,
  },
  monthLabel: {
    minWidth: RhythmMetrics.monthLabelMinWidth,
    textAlign: 'center',
  },
  calendarBody: {
    width: '100%',
    gap: Space.xs,
  },
  weekdayRow: {
    flexDirection: 'row',
    gap: Space.xs,
  },
  weekdayLabel: {
    flex: 1,
    textAlign: 'center',
    fontSize: RhythmMetrics.weekdaySize,
    lineHeight: RhythmMetrics.weekdayLeading,
  },
  grid: {
    gap: Space.xs,
  },
  week: {
    flexDirection: 'row',
    gap: Space.xs,
  },
  day: {
    flex: 1,
    height: RhythmMetrics.dayCellHeight,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    gap: RhythmMetrics.dayStackGap,
  },
  dayNumber: {
    fontSize: RhythmMetrics.dayNumberSize,
    lineHeight: RhythmMetrics.dayNumberLeading,
    fontWeight: '600',
  },
  outside: {
    opacity: RhythmMetrics.outsideDayOpacity,
  },
  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Space.sm,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: RhythmMetrics.legendItemGap,
  },
  legendSwatch: {
    width: RhythmMetrics.swatchSize,
    height: RhythmMetrics.swatchSize,
    borderRadius: RhythmMetrics.swatchCornerRadius,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
