import { StyleSheet } from 'react-native';

import { Borders, PillType, Radius, Space } from '@/constants';

import { RhythmMetrics } from '../rhythm.helper';

export const styles = StyleSheet.create({
  page: {
    gap: Space.sm,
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
    gap: Space.sm,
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
  hero: {
    gap: Space.sm,
  },
  summaryTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Space.md,
  },
  summaryCopy: {
    flex: 1,
    gap: Space.xxs,
    paddingTop: Space.xs,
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
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space.xs,
    paddingHorizontal: RhythmMetrics.pillPaddingX,
    paddingVertical: Space.xxs,
    borderRadius: Radius.full,
    borderWidth: Borders.thin,
  },
  pillText: {
    fontSize: PillType.fontSize,
    fontWeight: '400',
  },
  sheetLabel: {
    marginBottom: Space.xxs,
  },
  sheetLabelFirst: {
    marginTop: Space.lg,
  },
  sheetNote: {
    fontWeight: '400',
    lineHeight: RhythmMetrics.noteLeading,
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
    gap: RhythmMetrics.weekGap,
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
    columnGap: RhythmMetrics.legendGap,
    rowGap: Space.sm,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space.xs,
  },
  legendLabel: {
    fontWeight: '400',
  },
  legendSwatch: {
    width: RhythmMetrics.swatchSize,
    height: RhythmMetrics.swatchSize,
    borderRadius: RhythmMetrics.swatchCornerRadius,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
