import { View } from 'react-native';

import { AppText } from '@/components';
import { useTheme } from '@/hooks';

import { GuardiansMetrics } from '../guardians.helper';

import { styles } from './styles';

export type ShieldMathProps = {
  remaining: number;
  max: number;
  baseMax: number;
  usedThisCycle: number;
};

export function ShieldMath({ remaining, max, baseMax, usedThisCycle }: ShieldMathProps) {
  const colors = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={styles.cardHeader}>
        <AppText variant="headline">Shield math</AppText>
        <AppText
          variant="title"
          style={{ color: colors.amber, fontSize: GuardiansMetrics.shieldCountSize, fontWeight: '600' }}
        >
          {remaining}/{max}
        </AppText>
      </View>
      <View style={styles.mathRow}>
        <AppText variant="small" color="inkSoft">
          Base protection
        </AppText>
        <AppText variant="smallStrong">+{baseMax}</AppText>
      </View>
      <View style={[styles.mathRow, { borderTopColor: colors.border }]}>
        <AppText variant="small" color="inkMuted">
          Used so far
        </AppText>
        <AppText variant="small" color="inkMuted">
          −{usedThisCycle}
        </AppText>
      </View>
      <AppText variant="caption" color="inkMuted" style={{ fontWeight: '400' }}>
        Tokens cover missed days; guardian abilities add coverage of their own without spending any.
      </AppText>
    </View>
  );
}
