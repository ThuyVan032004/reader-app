import { View } from 'react-native';

import { DenCell } from './DenCell';
import { styles } from './styles';
import type { Guardian } from '../types';

export interface DenGridProps {
  guardians: Guardian[];
  activeId: string | null;
  bestStreak: number;
}

export function DenGrid({ guardians, activeId, bestStreak }: DenGridProps) {
  return (
    <View style={styles.grid}>
      {guardians.map((guardian) => (
        <DenCell key={guardian.id} guardian={guardian} isActive={guardian.id === activeId} bestStreak={bestStreak} />
      ))}
    </View>
  );
}
