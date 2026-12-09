export type ReadingGoal = {
  dailyMinutes: number;
  daysPerWeek: number;
};

export type StreakDayStatus = 'complete' | 'protected' | 'missed' | 'pending' | 'future' | 'untracked';

export type DayCell = {
  key: string;
  date: Date;
  status: StreakDayStatus;
  isOutside: boolean;
};

export type StreakStatistics = {
  currentStreak: number;
  bestStreak: number;
  totalReadDays: number;
  shieldRemaining: number;
  shieldMax: number;
  weeklyGoalProgress: number;
  hasMetWeeklyGoal: boolean;
};

export type ReadingLog = Record<string, number>;

export type StreakProtection = {
  max: number;
  usedDays: string[];
  activeUsages: number;
  nextRefillAt: number | null;
};

export type Guardian = {
  id: string;
  name: string;
  ability: string;
} | null;

export type GuardianEffects = null;
