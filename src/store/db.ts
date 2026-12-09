import { atom } from 'jotai';

/**
 * SQLite is the source of truth, so derived atoms re-read it when this counter
 * changes. Every write handler bumps it after the transaction commits.
 */
export const dbEpochAtom = atom(0);
