import { useColorScheme } from './useColorScheme';

import { Palette } from '@/constants';

export function useTheme() {
  return Palette[useColorScheme() === 'dark' ? 'dark' : 'light'];
}
