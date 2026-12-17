import { atom } from 'jotai';

import { createSyncContext, Repository, type SyncContext, type SyncedTable } from '@/lib/db';

/**
 * SQLite is the source of truth, so derived atoms re-read it when this counter
 * changes. Every write handler bumps it after the transaction commits.
 */
export const dbEpochAtom = atom(0);

let contextPromise: Promise<SyncContext> | null = null;

function loadSyncContext() {
  contextPromise ??= createSyncContext().catch((error: unknown) => {
    contextPromise = null;
    throw error;
  });
  return contextPromise;
}

export async function loadRepository<T extends SyncedTable>(table: T) {
  return new Repository(table, await loadSyncContext());
}
