import { useState } from 'react';
import { View } from 'react-native';

import { AppButton, AppChip, AppModal, AppPicker, AppText } from '@/components';

import { DAILY_GOAL_OPTIONS, DAYS_PER_WEEK_OPTIONS } from '@/constants';

import { StreakCard } from './containers/StreakCard';
import { styles } from './containers/styles';
import { formatMinutes } from './rhythm.helper';

import type { ReadingGoal, StreakStatistics } from './types';

export function RhythmScreen() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [draftDaily, setDraftDaily] = useState(10);
  const [draftDays, setDraftDays] = useState(5);

  const goal: ReadingGoal = { dailyMinutes: 10, daysPerWeek: 5 };
  const stats: StreakStatistics = {
    currentStreak: 14,
    bestStreak: 31,
    totalReadDays: 58,
    shieldRemaining: 3,
    shieldMax: 3,
    weeklyGoalProgress: 0.6,
    hasMetWeeklyGoal: false,
  };

  function openSettings() {
    setDraftDaily(goal.dailyMinutes);
    setDraftDays(goal.daysPerWeek);
    setSettingsOpen(true);
  }

  function saveSettings() {
    setSettingsOpen(false);
  }

  return (
    <View style={styles.page}>
      <View style={styles.header}>
        <View style={styles.headerCopy}>
          <AppText variant="label" color="inkMuted">
            Your rhythm
          </AppText>
          <AppText variant="headline">Small sessions, kept often.</AppText>
        </View>
        <AppButton iconLeft="settings" accessibilityLabel="Edit rhythm goal" variant="surface" onPress={openSettings} />
      </View>

      <StreakCard stats={stats} goal={goal} />

      <AppModal visible={settingsOpen} onClose={() => setSettingsOpen(false)} title="Reading rhythm" closeText="Close">
        <AppText variant="label" color="inkMuted">
          Minimum per reading day
        </AppText>
        <View style={styles.chipWrap}>
          {DAILY_GOAL_OPTIONS.map((minutes) => (
            <AppChip
              key={minutes}
              label={formatMinutes(minutes)}
              selected={draftDaily === minutes}
              tone="accent"
              onPress={() => setDraftDaily(minutes)}
            />
          ))}
        </View>
        <AppText variant="caption" color="inkMuted">
          30 seconds counts. The minimum only sets the ring — showing up keeps the streak.
        </AppText>

        <AppText variant="label" color="inkMuted">
          Reading days per week
        </AppText>
        <AppPicker
          accessibilityLabel="Reading days per week"
          options={DAYS_PER_WEEK_OPTIONS.map((days) => ({
            label: String(days),
            value: days as number,
          }))}
          value={draftDays}
          onChange={setDraftDays}
        />
        <AppText variant="caption" color="inkMuted">
          Rest days are part of the rhythm. The weekly target is what matters.
        </AppText>

        <AppButton label="Save goal" onPress={saveSettings} iconLeft="check" />
      </AppModal>
    </View>
  );
}
