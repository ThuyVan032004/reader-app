import { DEFAULT_READING_GOAL } from '@/constants';
import type { ReadingGoal } from '@/screens/rhythm/types';
import type { User } from '@/types';

const DAYS_IN_WEEK = 7;

export function goalFromUser(user: User | undefined): ReadingGoal {
  if (!user) return DEFAULT_READING_GOAL;
  return { dailyMinutes: user.dailyGoalMinutes, daysPerWeek: user.weeklyGoalDays };
}

function toLocalDateKey(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function currentWeekRange(today: Date) {
  const daysSinceMonday = (today.getDay() + DAYS_IN_WEEK - 1) % DAYS_IN_WEEK;
  const monday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - daysSinceMonday);
  const sunday = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + DAYS_IN_WEEK - 1);
  return { fromLocalDate: toLocalDateKey(monday), toLocalDate: toLocalDateKey(sunday) };
}
