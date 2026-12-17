import Storage from 'expo-sqlite/kv-store';
import { atom } from 'jotai';
import { unwrap } from 'jotai/utils';

import { user as userTable } from '@/lib/db';
import type { AppThemePreference } from '@/types';

import { saveUserFields } from './account';
import { userAtom } from './auth';
import { dbEpochAtom, loadRepository } from './db';

export type ThemePreference = AppThemePreference;

const DEVICE_THEME_KEY = 'margin.themePreference';

function readDeviceTheme(): ThemePreference {
  const stored = Storage.getItemSync(DEVICE_THEME_KEY);
  return stored === null ? 'system' : (JSON.parse(stored) as ThemePreference);
}

function writeDeviceTheme(theme: ThemePreference) {
  Storage.setItemSync(DEVICE_THEME_KEY, JSON.stringify(theme));
}

const userThemeQueryAtom = atom(async (get): Promise<ThemePreference | null> => {
  get(dbEpochAtom);
  const user = get(userAtom);
  if (!user) return null;
  try {
    const users = await loadRepository(userTable);
    const stored = users.getDetail(user.id)?.appTheme ?? 'system';
    const device = readDeviceTheme();
    if (stored === 'system' && device !== 'system') {
      await saveUserFields(user, { appTheme: device });
      return device;
    }
    writeDeviceTheme(stored);
    return stored;
  } catch {
    return null;
  }
});

const userThemeAtom = unwrap(userThemeQueryAtom, (previous) => previous ?? null);

export const themePreferenceAtom = atom(
  (get) => (get(userAtom) ? get(userThemeAtom) : null) ?? readDeviceTheme(),
  async (get, set, preference: ThemePreference) => {
    const user = get(userAtom);
    if (!user) return;
    try {
      await saveUserFields(user, { appTheme: preference });
      writeDeviceTheme(preference);
      set(dbEpochAtom, (epoch) => epoch + 1);
    } catch {
      return;
    }
  }
);
