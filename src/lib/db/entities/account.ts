import { integer, real, sqliteTable, text } from 'drizzle-orm/sqlite-core';
import type { User } from '@/types';
import { syncColumns, syncConstraints, type SyncedEntity } from './sync';

export const user = sqliteTable(
  'User',
  {
    id: text('id').primaryKey(),
    username: text('username').notNull(),
    createdAt: integer('created_at').notNull(),
    dailyGoalMinutes: integer('daily_goal_minutes').notNull(),
    weeklyGoalDays: integer('weekly_goal_days').notNull(),
    timezone: text('timezone').notNull(),
    readerFontSize: integer('reader_font_size').notNull(),
    readerLineHeight: real('reader_line_height').notNull(),
    readerFont: text('reader_font').notNull(),
    readerTheme: text('reader_theme').notNull(),
    appTheme: text('app_theme', { enum: ['system', 'light', 'dark'] })
      .notNull()
      .default('system'),
    ...syncColumns,
  },
  (table) => syncConstraints('user', table)
);

type Expand<T> = { [K in keyof T]: T[K] };
type IsExactly<A, B> =
  (<T>() => T extends Expand<A> ? 1 : 2) extends <T>() => T extends Expand<B> ? 1 : 2 ? true : false;
type Expect<T extends true> = T;

export type UserEntityMatchesTable = Expect<IsExactly<SyncedEntity<User>, typeof user.$inferSelect>>;
