export interface ReadingGoal {
  dailyMinutes: number;
  daysPerWeek: number;
}

export type StreakDayStatus = 'complete' | 'protected' | 'missed' | 'pending' | 'future' | 'untracked';

export interface DayCell {
  key: string;
  date: Date;
  status: StreakDayStatus;
  isOutside: boolean;
}

export interface StreakStatistics {
  currentStreak: number;
  bestStreak: number;
  totalReadDays: number;
  shieldRemaining: number;
  shieldMax: number;
  weekDaysRead: number;
  weeklyGoalProgress: number;
  hasMetWeeklyGoal: boolean;
}

export type Guardian = {
  id: string;
  name: string;
  ability: string;
} | null;
