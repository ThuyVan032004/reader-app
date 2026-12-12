import { View } from 'react-native';

import { AppButton, AppIcon, AppText } from '@/components';
import { RhythmControl } from '@/constants';

import { useTheme } from '@/hooks';
import { buildMockMonth } from '../mocks';
import { dayLabel, formatWeekday, RhythmMetrics, visualFor } from '../rhythm.helper';
import type { StreakDayStatus } from '../types';
import { styles } from './styles';

const LEGEND: { status: StreakDayStatus; label: string }[] = [
  { status: 'complete', label: 'Read' },
  { status: 'protected', label: 'Protected' },
  { status: 'missed', label: 'Missed' },
  { status: 'pending', label: 'Today' },
];

/**
 * Monday-first month grid with month navigation, read/protected/missed/today
 * states, and a legend.
 */
export function StreakCalendar() {
  const colors = useTheme();
  const { weeks, monthLabel, readDays, protectedDays, missedDays } = buildMockMonth();
  // Dev UI: month navigation is not wired up yet.
  const canGoForward = false;
  const onPreviousMonth = () => {};
  const onNextMonth = () => {};
  const weekdayLabels = weeks[0]?.map((day) => formatWeekday(day.date).slice(0, 1)) ?? [];

  return (
    <>
      <View style={styles.monthNav}>
        <AppButton
          iconLeft="back"
          variant="ghost"
          accessibilityLabel="Previous month"
          onPress={onPreviousMonth}
          size={RhythmControl.monthButton}
          iconSize={RhythmMetrics.monthIcon}
        />
        <AppText variant="smallStrong" style={styles.monthLabel} numberOfLines={1}>
          {monthLabel}
        </AppText>
        <AppButton
          iconLeft="forward"
          variant="ghost"
          accessibilityLabel="Next month"
          disabled={!canGoForward}
          onPress={onNextMonth}
          size={RhythmControl.monthButton}
          iconSize={RhythmMetrics.monthIcon}
        />
      </View>

      <AppText variant="caption" color="inkMuted">
        {readDays} read · {protectedDays} protected · {missedDays} missed
      </AppText>

      <View style={styles.calendarBody}>
        <View style={styles.weekdayRow}>
          {weekdayLabels.map((label, index) => (
            <AppText key={`${label}-${index}`} variant="label" color="inkMuted" style={styles.weekdayLabel}>
              {label}
            </AppText>
          ))}
        </View>

        <View style={styles.grid}>
          {weeks.map((week, weekIndex) => (
            <View key={`week-${weekIndex}`} style={styles.week}>
              {week.map((day) => {
                const visual = visualFor(day.status, colors);
                return (
                  <View
                    key={day.key}
                    accessible
                    accessibilityLabel={dayLabel(day)}
                    style={[
                      styles.day,
                      {
                        backgroundColor: visual.backgroundColor,
                        borderColor: visual.borderColor,
                        borderWidth: visual.borderWidth,
                      },
                      day.isOutside && styles.outside,
                    ]}
                  >
                    <AppText variant="caption" style={[styles.dayNumber, { color: visual.color }]}>
                      {day.date.getDate()}
                    </AppText>
                    {visual.icon ? (
                      <AppIcon name={visual.icon} size={RhythmMetrics.dayGlyph} color={visual.color} />
                    ) : null}
                  </View>
                );
              })}
            </View>
          ))}
        </View>
      </View>

      <View style={styles.legend}>
        {LEGEND.map((item) => {
          const visual = visualFor(item.status, colors);
          return (
            <View key={item.status} style={styles.legendItem}>
              <View
                style={[
                  styles.legendSwatch,
                  {
                    backgroundColor: visual.backgroundColor,
                    borderColor: visual.borderColor,
                    borderWidth: visual.borderWidth,
                  },
                ]}
              >
                {visual.icon ? <AppIcon name={visual.icon} size={RhythmMetrics.dayGlyph} color={visual.color} /> : null}
              </View>
              <AppText variant="caption" color="inkMuted" style={styles.legendLabel}>
                {item.label}
              </AppText>
            </View>
          );
        })}
      </View>
    </>
  );
}
