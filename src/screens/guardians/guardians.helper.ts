import type { Guardian } from './types';

export function unlockStatus(guardian: Guardian, bestStreak: number): { unlocked: boolean; remaining: number } {
  return {
    unlocked: bestStreak >= guardian.unlockAt,
    remaining: Math.max(0, guardian.unlockAt - bestStreak),
  };
}

export const GuardiansMetrics = {
  shieldCountSize: 22,
  emptyRingSize: 92,
  emptyCopyMaxWidth: 240,
  chipPaddingY: 3,
  devotionSize: 17,
  devotionLeading: 24,
} as const;
