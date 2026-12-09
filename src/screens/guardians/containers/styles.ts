import { StyleSheet } from 'react-native';

import { Borders, Radius, Space } from '@/constants';

import { GuardiansMetrics } from '../guardians.helper';

export const styles = StyleSheet.create({
  page: {
    gap: Space.xl,
    paddingTop: Space.sm,
  },
  denHeader: {
    gap: Space.xs,
  },
  header: {
    gap: Space.xs,
  },
  hero: {
    borderWidth: Borders.thin,
    borderRadius: Radius.xxl,
    padding: Space.xl,
  },
  heroInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space.lg,
  },
  heroAvatar: {},
  heroCopy: {
    flex: 1,
    gap: Space.xs,
  },
  heroEmpty: {
    alignItems: 'center',
    gap: Space.sm,
    paddingVertical: Space.xl,
  },
  emptyRing: {
    width: GuardiansMetrics.emptyRingSize,
    height: GuardiansMetrics.emptyRingSize,
    borderRadius: Radius.full,
    borderWidth: Borders.strong,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyCopy: {
    textAlign: 'center',
    maxWidth: GuardiansMetrics.emptyCopyMaxWidth,
  },
  abilityChip: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space.xs,
    paddingHorizontal: Space.sm,
    paddingVertical: GuardiansMetrics.chipPaddingY,
    borderRadius: Radius.full,
  },
  devotion: {
    fontSize: GuardiansMetrics.devotionSize,
    lineHeight: GuardiansMetrics.devotionLeading,
  },
  card: {
    gap: Space.md,
    borderWidth: Borders.thin,
    borderRadius: Radius.xl,
    padding: Space.lg,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Space.md,
  },
  mathRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Space.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'transparent',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Space.md,
  },
  cell: {
    flexGrow: 1,
    flexBasis: '44%',
    alignItems: 'center',
    gap: Space.xs,
    borderWidth: Borders.thin,
    borderRadius: Radius.xl,
    paddingHorizontal: Space.md,
    paddingVertical: Space.lg,
  },
  cellActive: {
    borderWidth: Borders.strong,
  },
  cellAvatar: {
    marginBottom: Space.xs,
  },
  cellNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space.xs,
  },
  cellSpecies: {
    textAlign: 'center',
  },
  cellAbility: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space.xs,
    paddingHorizontal: Space.sm,
    paddingVertical: GuardiansMetrics.chipPaddingY,
    borderRadius: Radius.full,
  },
  cellWatch: {},
  reminderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Space.md,
  },
  flex: {
    flex: 1,
  },
  sheetBody: {
    alignItems: 'center',
    gap: Space.md,
    paddingBottom: Space.lg,
  },
  sheetAvatar: {
    marginBottom: Space.xs,
  },
  sheetCenter: {
    textAlign: 'center',
  },
  sheetProgress: {
    alignSelf: 'stretch',
    gap: Space.sm,
    marginTop: Space.xs,
  },
});
