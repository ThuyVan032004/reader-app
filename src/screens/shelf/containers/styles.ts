import { StyleSheet } from 'react-native';

import { Borders, Fonts, Motion, Opacity, Radius, Space } from '@/constants';

import { CoverOverlay, ShelfMetrics } from '../shelf.helper';

export const styles = StyleSheet.create({
  page: {
    gap: Space.xl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: Space.md,
    paddingTop: Space.sm,
  },
  headerCopy: {
    flex: 1,
    gap: Space.xs,
  },
  shelfToolbar: {
    gap: Space.lg,
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Space.md,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: Space.xxl,
  },
  gridItem: {
    width: '47.8%',
  },
  sheetNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Space.sm,
    padding: Space.md,
    borderRadius: Radius.md,
  },
  accountPanel: {
    gap: Space.md,
  },
  accountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space.md,
    paddingBottom: Space.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  importOptions: {
    gap: Space.md,
  },
  importOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space.md,
    padding: Space.md,
    borderRadius: Radius.lg,
    borderWidth: Borders.thin,
  },
  importOptionIcon: {
    width: Space.huge + Space.xs,
    height: Space.huge + Space.xs,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  flex: {
    flex: 1,
  },
  card: {
    flex: 1,
    padding: Space.sm,
    gap: Space.sm,
  },
  cardPressed: {
    opacity: Opacity.pressedSoft,
    transform: [{ scale: Motion.pressScale }],
  },
  meta: {
    gap: Space.xxs,
  },
  cardTitle: {
    fontSize: ShelfMetrics.cardTitleSize,
    lineHeight: ShelfMetrics.cardTitleLeading,
  },
  formatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space.sm,
    marginTop: Space.xxs,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space.sm,
    marginTop: Space.xxs,
  },
  progressFill: {
    flex: 1,
  },
  cover: {
    width: '100%',
    aspectRatio: 2 / 3,
    borderRadius: Radius.sm,
    overflow: 'hidden',
    padding: Space.md,
    justifyContent: 'space-between',
  },
  spine: {
    position: 'absolute',
    left: ShelfMetrics.spineOffset,
    top: 0,
    bottom: 0,
    width: Borders.thin,
    backgroundColor: CoverOverlay.spine,
  },
  topSheen: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: '38%',
    backgroundColor: CoverOverlay.sheen,
  },
  motif: {
    ...StyleSheet.absoluteFill,
    overflow: 'hidden',
  },
  sunDisc: {
    position: 'absolute',
  },
  sunRing: {
    position: 'absolute',
    borderWidth: StyleSheet.hairlineWidth,
  },
  arch: {
    position: 'absolute',
    borderWidth: StyleSheet.hairlineWidth,
  },
  lineStack: {
    position: 'absolute',
    left: Space.md + Space.xxs,
    right: Space.md + Space.xxs,
    bottom: Space.xl + Space.md + Space.xs,
    top: 'auto',
    height: Space.lg * 4,
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  orbit: {
    position: 'absolute',
    borderWidth: StyleSheet.hairlineWidth,
  },
  orbitDot: {
    position: 'absolute',
  },
  copy: {
    paddingTop: Space.xxl,
    paddingLeft: Space.xs,
    paddingRight: Space.lg,
    zIndex: 2,
  },
  coverTitle: {
    fontFamily: Fonts.serif,
    fontSize: ShelfMetrics.coverTitleSize,
    lineHeight: ShelfMetrics.coverTitleLeading,
    fontWeight: '600',
    letterSpacing: ShelfMetrics.coverTitleTracking,
  },
  author: {
    fontFamily: Fonts.sans,
    fontSize: ShelfMetrics.coverAuthorSize,
    lineHeight: ShelfMetrics.coverAuthorLeading,
    fontWeight: '600',
    letterSpacing: ShelfMetrics.coverAuthorTracking,
    opacity: Opacity.muted,
    paddingLeft: Space.xxs,
    zIndex: 2,
  },
  emptyCard: {
    alignItems: 'center',
    gap: Space.md,
  },
  emptyIcon: {
    width: Space.giant,
    height: Space.giant,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
