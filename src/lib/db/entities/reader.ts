import { sql } from 'drizzle-orm';
import { check, index, integer, real, sqliteTable, text, unique } from 'drizzle-orm/sqlite-core';
import { user } from './account';
import { book } from './shelf';
import { syncColumns, syncConstraints } from './sync';

export const readingProgress = sqliteTable(
  'ReadingProgress',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => user.id),
    bookId: text('book_id')
      .notNull()
      .references(() => book.id),
    locator: text('locator'),
    pageIndex: integer('page_index'),
    percent: real('percent').notNull(),
    ...syncColumns,
  },
  (table) => [
    unique('reading_progress_user_book_unique').on(table.userId, table.bookId),
    check('reading_progress_position_check', sql`(${table.locator} is null) <> (${table.pageIndex} is null)`),
    ...syncConstraints('reading_progress', table),
  ]
);

export const bookmark = sqliteTable(
  'Bookmark',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => user.id),
    bookId: text('book_id')
      .notNull()
      .references(() => book.id),
    locator: text('locator'),
    pageIndex: integer('page_index'),
    percent: real('percent').notNull(),
    chapterTitle: text('chapter_title'),
    ...syncColumns,
  },
  (table) => [
    check('bookmark_position_check', sql`(${table.locator} is null) <> (${table.pageIndex} is null)`),
    index('bookmark_user_book_lookup')
      .on(table.userId, table.bookId)
      .where(sql`deleted_at is null`),
    ...syncConstraints('bookmark', table),
  ]
);

export const highlight = sqliteTable(
  'Highlight',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => user.id),
    bookId: text('book_id')
      .notNull()
      .references(() => book.id),
    cfi: text('cfi'),
    pageIndex: integer('page_index'),
    startOffset: integer('start_offset'),
    endOffset: integer('end_offset'),
    quote: text('quote').notNull(),
    contextBefore: text('context_before').notNull(),
    contextAfter: text('context_after').notNull(),
    color: text('color').notNull(),
    ...syncColumns,
  },
  (table) => [
    check(
      'highlight_position_check',
      sql`(${table.cfi} is not null and ${table.pageIndex} is null and ${table.startOffset} is null and ${table.endOffset} is null)
        or (${table.cfi} is null and ${table.pageIndex} is not null and ${table.startOffset} is not null and ${table.endOffset} is not null and ${table.startOffset} < ${table.endOffset})`
    ),
    index('highlight_position_lookup')
      .on(table.userId, table.bookId, table.pageIndex, table.startOffset)
      .where(sql`deleted_at is null`),
    ...syncConstraints('highlight', table),
  ]
);

export const note = sqliteTable(
  'Note',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => user.id),
    bookId: text('book_id')
      .notNull()
      .references(() => book.id),
    highlightId: text('highlight_id').references(() => highlight.id),
    locator: text('locator'),
    pageIndex: integer('page_index'),
    content: text('content').notNull(),
    ...syncColumns,
  },
  (table) => [
    check(
      'note_anchor_check',
      sql`(${table.highlightId} is not null) + (${table.locator} is not null) + (${table.pageIndex} is not null) = 1`
    ),
    index('note_highlight_lookup').on(table.highlightId),
    index('note_user_book_lookup')
      .on(table.userId, table.bookId)
      .where(sql`deleted_at is null`),
    ...syncConstraints('note', table),
  ]
);

export type ReadingProgressRow = typeof readingProgress.$inferSelect;
export type BookmarkRow = typeof bookmark.$inferSelect;
export type HighlightRow = typeof highlight.$inferSelect;
export type NoteRow = typeof note.$inferSelect;
