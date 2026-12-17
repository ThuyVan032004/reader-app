import { and, eq, getTableName, is, isNull, max, type SQL } from 'drizzle-orm';
import { SQLiteTable, type AnySQLiteColumn } from 'drizzle-orm/sqlite-core';
import { getRandomValues } from 'expo-crypto';
import DeviceInfo from 'react-native-device-info';
import { v7 as uuidv7 } from 'uuid';
import { database, type Database } from './client';
import * as entities from './entities';
import { syncOutbox, type OutboxOperation, type SyncStateValue } from './entities';
import { createHybridLogicalClock } from './hlc';

export interface SyncedTable extends SQLiteTable {
  id: AnySQLiteColumn<{ data: string }>;
  updatedAt: AnySQLiteColumn<{ data: number }>;
  deletedAt: AnySQLiteColumn<{ data: number; notNull: false }>;
  deviceId: AnySQLiteColumn<{ data: string }>;
  syncState: AnySQLiteColumn<{ data: SyncStateValue }>;
}

type SyncKeys = 'updatedAt' | 'deletedAt' | 'deviceId' | 'revision' | 'syncState';
export type Row<T extends SyncedTable> = T['$inferSelect'];
export type Values<T extends SyncedTable> = Omit<T['$inferInsert'], SyncKeys | 'id'> & { id?: string };

type Tx = Parameters<Parameters<Database['transaction']>[0]>[0];

const SYNCED_TABLES = Object.values(entities).filter(
  (table) => is(table, SQLiteTable) && 'updatedAt' in table
) as SyncedTable[];

function latestUpdatedAt(db: Database): number {
  return Math.max(
    0,
    ...SYNCED_TABLES.map((t) =>
      Number(
        db
          .select({ v: max(t.updatedAt) })
          .from(t)
          .get()?.v ?? 0
      )
    )
  );
}

export interface SyncContext {
  db: Database;
  deviceId: string;
  clock: ReturnType<typeof createHybridLogicalClock>;
  newId: () => string;
  now: () => number;
}

export async function createSyncContext(): Promise<SyncContext> {
  return {
    db: database,
    deviceId: await DeviceInfo.getUniqueId(),
    clock: createHybridLogicalClock(latestUpdatedAt(database), Date.now),
    now: Date.now,
    newId: () => uuidv7({ rng: () => getRandomValues(new Uint8Array(16)) }),
  };
}

export class Repository<T extends SyncedTable> {
  constructor(
    private readonly table: T,
    private readonly context: SyncContext
  ) {}

  private stamp(values: { id: string } & Record<string, unknown>) {
    const { clock, deviceId } = this.context;
    return { ...values, updatedAt: clock.tick(), deviceId, syncState: 'dirty' as const } as T['$inferInsert'] & {
      id: string;
    };
  }

  private transact(
    operation: OutboxOperation,
    values: T['$inferInsert'] & { id: string },
    mutate: (tx: Tx) => unknown
  ) {
    return this.context.db.transaction((tx) => {
      const row = mutate(tx) as Row<T> | undefined;
      if (row) {
        tx.insert(syncOutbox)
          .values({
            entity: getTableName(this.table),
            entityId: values.id,
            operation,
            payloadJson: JSON.stringify(values),
            createdAt: this.context.now(),
            retryCount: 0,
          })
          .run();
      }
      return row;
    });
  }

  getDetail(id: string): Row<T> | undefined {
    return this.getAll(eq(this.table.id, id))[0];
  }

  create(input: Values<T>): Row<T> {
    const values = this.stamp({ ...input, id: input.id ?? this.context.newId() });
    return this.transact('create', values, (tx) => tx.insert(this.table).values(values).returning().get())!;
  }

  update(id: string, patch: Partial<Values<T>>): Row<T> | undefined {
    const values = this.stamp({ ...patch, id });
    return this.transact('update', values, (tx) =>
      tx
        .update(this.table)
        .set(values)
        .where(and(eq(this.table.id, id), isNull(this.table.deletedAt)))
        .returning()
        .get()
    );
  }

  delete(id: string): void {
    const values = this.stamp({ deletedAt: this.context.now(), id });
    this.transact('delete', values, (tx) =>
      tx
        .update(this.table)
        .set(values)
        .where(and(eq(this.table.id, id), isNull(this.table.deletedAt)))
        .returning()
        .get()
    );
  }

  getAll(where?: SQL): Row<T>[] {
    return this.context.db
      .select()
      .from(this.table)
      .where(and(isNull(this.table.deletedAt), where))
      .all() as Row<T>[];
  }
}
