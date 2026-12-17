import { sql } from 'drizzle-orm';
import { check, index, integer, sqliteTable, text, type AnySQLiteColumn } from 'drizzle-orm/sqlite-core';

export const SYNC_STATES = ['synced', 'dirty', 'conflict'] as const;
export const OUTBOX_OPERATIONS = ['create', 'update', 'delete'] as const;

export type SyncStateValue = (typeof SYNC_STATES)[number];
export type OutboxOperation = (typeof OUTBOX_OPERATIONS)[number];

export const syncColumns = {
  updatedAt: integer('updated_at').notNull(),
  deletedAt: integer('deleted_at'),
  deviceId: text('device_id').notNull(),
  revision: integer('revision').notNull().default(0),
  syncState: text('sync_state', { enum: SYNC_STATES }).notNull().default('synced'),
};

export interface SyncColumns {
  updatedAt: number;
  deletedAt: number | null;
  deviceId: string;
  revision: number;
  syncState: SyncStateValue;
}

export type SyncedEntity<T> = T & SyncColumns;

interface SyncColumnRefs {
  syncState: AnySQLiteColumn;
  revision: AnySQLiteColumn;
}

export function syncConstraints(name: string, table: SyncColumnRefs) {
  return [
    check(`${name}_sync_state_check`, sql`${table.syncState} in ('synced', 'dirty', 'conflict')`),
    index(`${name}_dirty_lookup`)
      .on(table.syncState)
      .where(sql`sync_state <> 'synced'`),
    index(`${name}_revision_lookup`).on(table.revision),
  ];
}

export const syncOutbox = sqliteTable(
  'SyncOutbox',
  {
    id: integer('id').primaryKey({ autoIncrement: true }),
    entity: text('entity').notNull(),
    entityId: text('entity_id').notNull(),
    operation: text('operation', { enum: OUTBOX_OPERATIONS }).notNull(),
    payloadJson: text('payload_json').notNull(),
    createdAt: integer('created_at').notNull(),
    retryCount: integer('retry_count').notNull(),
  },
  (table) => [
    check('sync_outbox_operation_check', sql`${table.operation} in ('create', 'update', 'delete')`),
    index('sync_outbox_order_lookup').on(table.id),
  ]
);

export const syncState = sqliteTable('SyncState', {
  entity: text('entity').primaryKey(),
  lastRevision: integer('last_revision').notNull(),
  lastSyncedAt: integer('last_synced_at').notNull(),
});

export type SyncOutboxRow = typeof syncOutbox.$inferSelect;
export type SyncStateRow = typeof syncState.$inferSelect;
