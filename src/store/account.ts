import { DEFAULT_READING_GOAL, ReaderReading, type Fonts } from '@/constants';
import { user as userTable } from '@/lib/db';
import type { ReaderTheme, User } from '@/types';

import type { SessionUser } from './auth/session';
import { loadRepository } from './db';

const DEFAULT_READER_FONT: keyof typeof Fonts = 'serif';
const DEFAULT_READER_THEME: ReaderTheme = 'paper';

function defaultUser(user: SessionUser): User {
  return {
    id: user.id,
    username: user.username,
    createdAt: Date.now(),
    dailyGoalMinutes: DEFAULT_READING_GOAL.dailyMinutes,
    weeklyGoalDays: DEFAULT_READING_GOAL.daysPerWeek,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    readerFontSize: ReaderReading.fontSizeDefault,
    readerLineHeight: ReaderReading.lineSpacingDefault,
    readerFont: DEFAULT_READER_FONT,
    readerTheme: DEFAULT_READER_THEME,
    appTheme: 'system',
  };
}

export async function saveUserFields(user: SessionUser, fields: Partial<User>) {
  const users = await loadRepository(userTable);
  if (users.getDetail(user.id)) users.update(user.id, fields);
  else users.create({ ...defaultUser(user), ...fields, id: user.id });
}
