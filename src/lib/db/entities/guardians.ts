import { integer, sqliteTable, text, unique } from 'drizzle-orm/sqlite-core';
import { user } from './account';
import { syncColumns, syncConstraints } from './sync';

export const guardian = sqliteTable('Guardian', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  ability: text('ability').notNull(),
  devotion: text('devotion').notNull(),
  effect: text('effect').notNull(),
  sortOrder: integer('sort_order').notNull(),
  version: integer('version').notNull(),
});

export const achievement = sqliteTable('Achievement', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  category: text('category').notNull(),
  threshold: integer('threshold').notNull(),
  version: integer('version').notNull(),
});

export const userGuardian = sqliteTable(
  'User_Guardian',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => user.id),
    guardianId: text('guardian_id')
      .notNull()
      .references(() => guardian.id),
    unlockedAt: integer('unlocked_at').notNull(),
    ...syncColumns,
  },
  (table) => [
    unique('user_guardian_user_guardian_unique').on(table.userId, table.guardianId),
    ...syncConstraints('user_guardian', table),
  ]
);

export const userAchievement = sqliteTable(
  'User_Achievement',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => user.id),
    achievementId: text('achievement_id')
      .notNull()
      .references(() => achievement.id),
    unlockedAt: integer('unlocked_at').notNull(),
    ...syncColumns,
  },
  (table) => [
    unique('user_achievement_user_achievement_unique').on(table.userId, table.achievementId),
    ...syncConstraints('user_achievement', table),
  ]
);

export type GuardianRow = typeof guardian.$inferSelect;
export type AchievementRow = typeof achievement.$inferSelect;
export type UserGuardianRow = typeof userGuardian.$inferSelect;
export type UserAchievementRow = typeof userAchievement.$inferSelect;
