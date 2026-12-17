import { sql } from 'drizzle-orm';
import { check, index, integer, real, sqliteTable, text } from 'drizzle-orm/sqlite-core';
import { user } from './account';
import { guardian } from './guardians';
import { book } from './shelf';
import { syncColumns, syncConstraints } from './sync';

export const SHIELD_USAGE_SOURCES = ['auto', 'guardian'] as const;

export const readingSession = sqliteTable(
  'ReadingSession',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => user.id),
    bookId: text('book_id')
      .notNull()
      .references(() => book.id),
    startedAt: integer('started_at').notNull(),
    endedAt: integer('ended_at').notNull(),
    durationSeconds: integer('duration_seconds').notNull(),
    timezoneOffsetMinutes: integer('timezone_offset_minutes').notNull(),
    ...syncColumns,
  },
  (table) => [
    index('reading_session_user_started_at_lookup').on(table.userId, table.startedAt),
    ...syncConstraints('reading_session', table),
  ]
);

export const streakShieldGrant = sqliteTable(
  'StreakShieldGrant',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => user.id),
    grantType: text('grant_type').notNull(),
    amount: integer('amount').notNull(),
    grantedAt: integer('granted_at').notNull(),
    guardianId: text('guardian_id').references(() => guardian.id),
    ...syncColumns,
  },
  (table) => syncConstraints('streak_shield_grant', table)
);

export const streakShieldUsage = sqliteTable(
  'StreakShieldUsage',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => user.id),
    shieldDate: text('shield_date').notNull(),
    usedAt: integer('used_at').notNull(),
    source: text('source', { enum: SHIELD_USAGE_SOURCES }).notNull(),
    guardianId: text('guardian_id').references(() => guardian.id),
    refillDays: integer('refill_days').notNull(),
    refillReduction: real('refill_reduction').notNull(),
    ...syncColumns,
  },
  (table) => [
    check('streak_shield_usage_source_check', sql`${table.source} in ('auto', 'guardian')`),
    ...syncConstraints('streak_shield_usage', table),
  ]
);

export type ReadingSessionRow = typeof readingSession.$inferSelect;
export type StreakShieldGrantRow = typeof streakShieldGrant.$inferSelect;
export type StreakShieldUsageRow = typeof streakShieldUsage.$inferSelect;
