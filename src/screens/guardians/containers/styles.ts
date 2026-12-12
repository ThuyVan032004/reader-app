import { StyleSheet } from 'react-native';

import { Borders, Radius, Space } from '@/constants';

import { GuardiansMetrics } from '../guardians.helper';

export const styles = StyleSheet.create({
  page: {
    gap: Space.sm,
    paddingTop: Space.xxs,
  },
  header: {
    gap: Space.sm,
  },
  intro: {
    fontWeight: '400',
    lineHeight: GuardiansMetrics.introLeading,
  },
  hero: {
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
    gap: GuardiansMetrics.chipGap,
    paddingHorizontal: GuardiansMetrics.chipPaddingX,
    paddingVertical: GuardiansMetrics.chipPaddingY,
    borderRadius: Radius.full,
  },
  abilityText: {
    lineHeight: GuardiansMetrics.abilityLeading,
  },
  card: {
    gap: Space.md,
  },
  shieldCard: {
    paddingLeft: Space.xl,
    paddingRight: Space.lg,
  },
  patrolCard: {
    borderRadius: Radius.lg,
  },
  patrolCaption: {
    fontWeight: '400',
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
    borderTopWidth: Borders.thin,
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
    minHeight: GuardiansMetrics.denCellHeight,
    borderWidth: Borders.thin,
    borderRadius: Radius.xl,
    paddingHorizontal: Space.md,
    paddingTop: Space.md,
    paddingBottom: Space.xs,
  },
  cellActive: {
    borderWidth: Borders.strong,
    paddingTop: Space.md + Borders.thin - Borders.strong,
    paddingBottom: Space.xs - Borders.thin - Borders.strong,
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
  cellWatch: {
    marginTop: Space.xs,
  },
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
