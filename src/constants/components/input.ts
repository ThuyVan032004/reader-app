import { AppColors } from '@/types';

export type InputState = 'idle' | 'focused' | 'error';

export const inputStyles = (colors: AppColors) => ({
  idle: {
    borderColor: colors.border,
    borderWidth: 1,
  },
  focused: {
    borderColor: colors.accent,
    borderWidth: 1.5,
  },
  error: {
    borderColor: colors.danger,
    borderWidth: 1.5,
  },
});
