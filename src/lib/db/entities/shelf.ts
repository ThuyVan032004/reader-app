import { sql } from 'drizzle-orm';
import { check, integer, sqliteTable, text, uniqueIndex } from 'drizzle-orm/sqlite-core';
import { user } from './account';
import { syncColumns, syncConstraints } from './sync';

export const BOOK_FORMATS = ['epub', 'pdf'] as const;
export const BOOK_CONTENT_TYPES = ['text', 'image'] as const;
export const BOOK_STATUSES = ['unread', 'reading', 'finished'] as const;
export const BOOK_SOURCE_TYPES = ['device', 'drive'] as const;
export const INDEX_STATUSES = ['pending', 'indexing', 'ready', 'failed'] as const;

export const book = sqliteTable(
  'Book',
  {
    id: text('id').primaryKey(),
    userId: text('user_id')
      .notNull()
      .references(() => user.id),
    title: text('title').notNull(),
    author: text('author').notNull(),
    format: text('format', { enum: BOOK_FORMATS }).notNull(),
    contentType: text('content_type', { enum: BOOK_CONTENT_TYPES }).notNull(),
    status: text('status', { enum: BOOK_STATUSES }).notNull(),
    coverTheme: text('cover_theme').notNull(),
    sourceType: text('source_type', { enum: BOOK_SOURCE_TYPES }).notNull(),
    fileHash: text('file_hash').notNull(),
    ...syncColumns,
  },
  (table) => [
    check('book_format_check', sql`${table.format} in ('epub', 'pdf')`),
    check('book_content_type_check', sql`${table.contentType} in ('text', 'image')`),
    check('book_status_check', sql`${table.status} in ('unread', 'reading', 'finished')`),
    check('book_source_type_check', sql`${table.sourceType} in ('device', 'drive')`),
    uniqueIndex('book_user_file_hash_unique')
      .on(table.userId, table.fileHash)
      .where(sql`deleted_at is null`),
    ...syncConstraints('book', table),
  ]
);

export const bookLocal = sqliteTable(
  'BookLocal',
  {
    bookId: text('book_id')
      .primaryKey()
      .references(() => book.id),
    filePath: text('file_path').notNull(),
    coverPath: text('cover_path').notNull(),
    fileSize: integer('file_size').notNull(),
    indexStatus: text('index_status', { enum: INDEX_STATUSES }).notNull(),
    pageCount: integer('page_count'),
    downloadedAt: integer('downloaded_at'),
  },
  (table) => [
    check('book_local_index_status_check', sql`${table.indexStatus} in ('pending', 'indexing', 'ready', 'failed')`),
  ]
);

export type BookRow = typeof book.$inferSelect;
export type BookLocalRow = typeof bookLocal.$inferSelect;
