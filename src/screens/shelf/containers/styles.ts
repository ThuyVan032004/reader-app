import { StyleSheet } from 'react-native';

import { Borders, Fonts, Motion, Opacity, Radius, Space, textStyles } from '@/constants';

import { CoverOverlay, ShelfMetrics } from '../shelf.helper';

export const styles = StyleSheet.create({
  page: {
    gap: Space.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: Space.md,
    marginBottom: Space.xl,
  },
  headerCopy: {
    flex: 1,
    gap: Space.sm,
  },
  shelfToolbar: {
    gap: Space.xl,
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Space.md,
  },
  addButton: {
    paddingHorizontal: Space.lg,
  },
  addLabel: {
    fontSize: textStyles.smallStrong.fontSize,
    lineHeight: textStyles.smallStrong.lineHeight,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: Space.xxl,
  },
  gridItem: {
    width: '46.86%',
  },
  importList: {
    marginTop: Space.sm,
  },
  sheetNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Space.sm,
    minHeight: ShelfMetrics.noteHeight,
    paddingTop: Space.xxl,
    paddingLeft: Space.md,
    paddingRight: Space.xl,
    paddingBottom: Space.xl,
    borderRadius: Radius.md,
    marginTop: -Space.xs,
  },
  sheetNoteText: {
    flex: 1,
    fontWeight: '400',
    lineHeight: ShelfMetrics.noteLeading,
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
  themeCard: {
    borderRadius: Radius.lg,
  },
  themeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space.md,
  },
  themeCaption: {
    fontWeight: '400',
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
    minHeight: ShelfMetrics.importRowMinHeight,
  },
  importOptionIcon: {
    width: Space.huge + Space.xs,
    height: Space.huge + Space.xs,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  importCopy: {
    flex: 1,
    alignSelf: 'flex-start',
  },
  importBody: {
    marginTop: Space.xxs,
    fontWeight: '400',
  },
  flex: {
    flex: 1,
  },
  card: {
    flex: 1,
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
    height: ShelfMetrics.formatTagHeight,
  },
  formatTag: {
    height: ShelfMetrics.formatTagHeight,
    paddingHorizontal: ShelfMetrics.formatTagPadding,
    borderRadius: Radius.xs,
    justifyContent: 'center',
  },
  formatLabel: {
    ...textStyles.badge,
    letterSpacing: ShelfMetrics.formatTagTracking,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space.sm,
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
    paddingTop: Space.md,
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
  emptyBody: {
    textAlign: 'center',
    fontWeight: '400',
  },
  emptyButton: {
    paddingHorizontal: Space.huge,
  },
  emptyIcon: {
    width: Space.giant,
    height: Space.giant,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
