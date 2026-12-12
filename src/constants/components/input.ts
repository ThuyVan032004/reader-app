import { AppColors } from '@/types';

import { Borders } from '../theme';

export type InputState = 'idle' | 'focused' | 'error';

export const inputStyles = (colors: AppColors) => ({
  idle: {
    borderColor: colors.border,
    borderWidth: Borders.thin,
  },
  focused: {
    borderColor: colors.accent,
    borderWidth: Borders.strong,
  },
  error: {
    borderColor: colors.danger,
    borderWidth: Borders.thin,
  },
});
