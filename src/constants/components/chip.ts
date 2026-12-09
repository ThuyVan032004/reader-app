import { AppColors } from '@/types';

export const chipStyles = (colors: AppColors) => ({
  neutral: {
    color: colors.inkSoft,
    background: colors.surfaceSunken,
  },
  accent: {
    color: colors.accent,
    background: colors.accentSoft,
  },
  sage: {
    color: colors.sage,
    background: colors.sageSoft,
  },
});
