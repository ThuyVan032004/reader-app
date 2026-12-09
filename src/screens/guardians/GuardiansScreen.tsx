import { View } from 'react-native';

import { DenGrid, DenHeader, GuardianHeader, GuardianHero, GuardianPatrol, ShieldMath, styles } from './containers';
import { GUARDIANS } from './mocks';
import type { Guardian } from './types';

// Dev-only UI data. Real data will come from src/store once the logic lands.
const BEST_STREAK = 31;
const ACTIVE_GUARDIAN: Guardian = GUARDIANS[0];
const PROTECTION = { remaining: 3, max: 3, baseMax: 3, usedThisCycle: 0 };

export function GuardiansScreen() {
  return (
    <View style={styles.page}>
      <GuardianHeader remaining={PROTECTION.remaining} max={PROTECTION.max} />

      <GuardianHero guardian={ACTIVE_GUARDIAN} />

      <ShieldMath
        remaining={PROTECTION.remaining}
        max={PROTECTION.max}
        baseMax={PROTECTION.baseMax}
        usedThisCycle={PROTECTION.usedThisCycle}
      />

      <DenHeader />

      <DenGrid guardians={GUARDIANS} activeId={ACTIVE_GUARDIAN.id} bestStreak={BEST_STREAK} />

      <GuardianPatrol />
    </View>
  );
}
