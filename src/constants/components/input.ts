import { AppColors } from '@/types';

import { Borders } from '../theme';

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
