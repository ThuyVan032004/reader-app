import type { ReadingGoal } from '@/screens/rhythm/types';

/** The reading rhythm a new reader starts with. */
export const DEFAULT_READING_GOAL: ReadingGoal = {
  dailyMinutes: 15,
  daysPerWeek: 5,
};

/** Minute presets offered for the daily reading goal. */
export const DAILY_GOAL_OPTIONS = [0.5, 1, 5, 10, 15, 30] as const;

/** Reading-days-per-week presets offered for the weekly rhythm. */
export const DAYS_PER_WEEK_OPTIONS = [1, 2, 3, 4, 5, 6, 7] as const;

/** The base permanent shield capacity granted to every reader. */
export const SEED_SHIELD_CAPACITY = 2;

/** Default cooldown before a used shield becomes available again, in days. */
export const SHIELD_REFILL_DAYS = 30;

export const RhythmControl = {
  monthButton: 31,
  cta: 50,
} as const;
