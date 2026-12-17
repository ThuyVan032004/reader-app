import { drizzle } from 'drizzle-orm/expo-sqlite';
import { openDatabaseSync } from 'expo-sqlite';
import * as schemas from './entities';

export const DATABASE_NAME = 'margin.db';

const expoDatabase = openDatabaseSync(DATABASE_NAME);
expoDatabase.execSync('PRAGMA journal_mode = WAL');
expoDatabase.execSync('PRAGMA foreign_keys = ON');

export const database = drizzle(expoDatabase, { schema: schemas });

export type Database = typeof database;
