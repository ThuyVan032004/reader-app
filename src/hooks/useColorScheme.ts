import { useAtomValue } from 'jotai';
import { useColorScheme as useSystemColorScheme } from 'react-native';

import { themePreferenceAtom } from '@/store';

export function useColorScheme(): 'light' | 'dark' {
  const preference = useAtomValue(themePreferenceAtom);
  const system = useSystemColorScheme();
  if (preference === 'light' || preference === 'dark') return preference;
  return system === 'dark' ? 'dark' : 'light';
}
