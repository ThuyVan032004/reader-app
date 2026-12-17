export interface GuardianEffects {
  comeback?: boolean;
  bonusShields?: number;
  maxShieldsCap?: number;
  shieldResetReduction?: number;
  carryShields?: number;
  weekendPass?: boolean;
  weeklyGoalShield?: boolean;
  autoBridgeDays?: number;
  doubleGoalShield?: boolean;
  weeklyGrace?: boolean;
  perfectWeekShields?: number;
}

export interface Guardian {
  id: string;
  name: string;
  species: string;
  ability: string;
  abilityText: string;
  devotion: string;
  unlockAt: number;
  effects: GuardianEffects;
}
