import { eq } from 'drizzle-orm';
import { atom } from 'jotai';
import { unwrap } from 'jotai/utils';

import { DEFAULT_READING_GOAL } from '@/constants';
import { readingSession, user as userTable } from '@/lib/db';
import type { ReadingGoal } from '@/screens/rhythm/types';

import { saveUserFields } from '../account';
import { userAtom } from '../auth';
import { dbEpochAtom, loadRepository } from '../db';
import { currentWeekRange, goalFromUser } from './goalSettings';

const SECONDS_PER_MINUTE = 60;
const MS_PER_MINUTE = 60000;

export type ReadingGoalState =
  | { status: 'loading' }
  | { status: 'ready'; goal: ReadingGoal; weekDaysRead: number }
  | { status: 'error'; error: unknown };

const readingGoalQueryAtom = atom(async (get): Promise<ReadingGoalState> => {
  get(dbEpochAtom);
  const user = get(userAtom);
  if (!user) return { status: 'ready', goal: DEFAULT_READING_GOAL, weekDaysRead: 0 };
  try {
    const goal = goalFromUser((await loadRepository(userTable)).getDetail(user.id));
    const { fromLocalDate, toLocalDate } = currentWeekRange(new Date());
    const secondsByDay = new Map<string, number>();
    (await loadRepository(readingSession)).getAll(eq(readingSession.userId, user.id)).forEach((session) => {
      const localDate = new Date(session.startedAt + session.timezoneOffsetMinutes * MS_PER_MINUTE)
        .toISOString()
        .slice(0, 10);
      secondsByDay.set(localDate, (secondsByDay.get(localDate) ?? 0) + session.durationSeconds);
    });
    const minSeconds = goal.dailyMinutes * SECONDS_PER_MINUTE;
    const weekDaysRead = [...secondsByDay].filter(
      ([date, seconds]) => date >= fromLocalDate && date <= toLocalDate && seconds >= minSeconds
    ).length;
    return { status: 'ready', goal, weekDaysRead };
  } catch (error) {
    return { status: 'error', error };
  }
});

export const readingGoalAtom = unwrap(
  readingGoalQueryAtom,
  (previous): ReadingGoalState => previous ?? { status: 'loading' }
);

export const saveReadingGoalAtom = atom(null, async (get, set, goal: ReadingGoal) => {
  const user = get(userAtom);
  if (!user) throw new Error('No signed-in user to save the reading goal for.');
  await saveUserFields(user, { dailyGoalMinutes: goal.dailyMinutes, weeklyGoalDays: goal.daysPerWeek });
  set(dbEpochAtom, (epoch) => epoch + 1);
});
