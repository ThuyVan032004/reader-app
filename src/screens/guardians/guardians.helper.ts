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
  chipPaddingX: 6,
  chipGap: 3,
  abilityLeading: 19,
  introLeading: 17,
  denCellHeight: 128,
} as const;
