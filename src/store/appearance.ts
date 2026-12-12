import Storage from 'expo-sqlite/kv-store';
import { atomWithStorage, createJSONStorage } from 'jotai/utils';

export type ThemePreference = 'system' | 'light' | 'dark';

const themeStorage = createJSONStorage<ThemePreference>(() => ({
  getItem: (key) => Storage.getItemSync(key),
  setItem: (key, value) => Storage.setItemSync(key, value),
  removeItem: (key) => {
    Storage.removeItemSync(key);
  },
}));

export const themePreferenceAtom = atomWithStorage<ThemePreference>('margin.themePreference', 'system', themeStorage, {
  getOnInit: true,
});
