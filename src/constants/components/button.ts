import { AppColors } from '@/types';

export const buttonStyles = (colors: AppColors) => ({
  primary: {
    surface: { backgroundColor: colors.accent, borderColor: colors.accent },
    label: { color: colors.accentInk },
    icon: colors.accentInk,
  },
  secondary: {
    surface: {
      backgroundColor: 'transparent',
      borderColor: colors.borderStrong,
    },
    label: { color: colors.ink },
    icon: colors.ink,
  },
  soft: {
    surface: {
      backgroundColor: colors.accentSoft,
      borderColor: colors.accentSoft,
    },
    label: { color: colors.accent },
    icon: colors.accent,
  },
  accent: {
    surface: { backgroundColor: 'transparent', borderColor: colors.accent },
    label: { color: colors.accent },
    icon: colors.accent,
  },
  surface: {
    surface: { backgroundColor: colors.surface, borderColor: colors.border },
    label: { color: colors.ink },
    icon: colors.ink,
  },
  ghost: {
    surface: { backgroundColor: 'transparent', borderColor: 'transparent' },
    label: { color: colors.inkSoft },
    icon: colors.inkSoft,
  },
  plain: {
    surface: { backgroundColor: 'transparent', borderColor: 'transparent' },
    label: { color: colors.inkMuted },
    icon: colors.inkSoft,
  },
  danger: {
    surface: {
      backgroundColor: colors.dangerSoft,
      borderColor: colors.dangerSoft,
    },
    label: { color: colors.danger },
    icon: colors.danger,
  },
});
