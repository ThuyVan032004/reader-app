import { migrate } from 'drizzle-orm/expo-sqlite/migrator';
import { useEffect, useState } from 'react';
import { Motion } from '@/constants';
import { database } from '@/lib/db/client';
import migrations from '@/lib/db/migrations/migrations';

export type DatabaseMigrationStatus = 'migrating' | 'ready' | 'failed' | 'retrying';

export function useDatabaseMigrations() {
  const [status, setStatus] = useState<DatabaseMigrationStatus>('migrating');
  const [failures, setFailures] = useState(0);
  useEffect(() => {
    if (status === 'ready' || status === 'failed') return;
    const minimumWait = new Promise((resolve) => setTimeout(resolve, status === 'retrying' ? Motion.gentle : 0));
    void Promise.allSettled([migrate(database, migrations), minimumWait]).then(([result]) => {
      if (result.status === 'rejected') console.error('Database migration failed', result.reason);
      setFailures((count) => count + Number(result.status === 'rejected'));
      setStatus(result.status === 'fulfilled' ? 'ready' : 'failed');
    });
  }, [status]);
  return { status, failures, retry: () => status === 'failed' && setStatus('retrying') };
}
