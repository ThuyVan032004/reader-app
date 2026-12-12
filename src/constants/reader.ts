import type { SheetName } from '@/screens/reader/types';
import type { HighlightColor, IconName, ReaderTheme } from '@/types';

import { Fonts, Motion, ReaderPalettes } from './theme';

export type ReaderThemeOption = {
  value: ReaderTheme;
  label: string;
  icon: IconName;
};

/** Page themes offered in the reader's appearance sheet. */
export const READER_THEME_OPTIONS: ReaderThemeOption[] = [
  { value: 'paper', label: 'Paper', icon: 'sun' },
  { value: 'sepia', label: 'Sepia', icon: 'coffee' },
  { value: 'night', label: 'Night', icon: 'moon' },
];

export type ReaderToolSheet = Exclude<SheetName, 'selection' | null>;

export type ReaderToolOption = {
  sheet: ReaderToolSheet;
  label: string;
  icon: IconName;
};

export const READER_TOOL_OPTIONS: ReaderToolOption[] = [
  { sheet: 'contents', label: 'Contents', icon: 'contents' },
  { sheet: 'bookmarks', label: 'Marks', icon: 'bookmarkOutline' },
  { sheet: 'notes', label: 'Notes', icon: 'notes' },
  { sheet: 'appearance', label: 'Aa', icon: 'textSize' },
];

export const LINE_SPACING_OPTIONS = [
  { value: 1.5, label: 'Cozy' },
  { value: 1.62, label: 'Relaxed' },
  { value: 1.8, label: 'Airy' },
];

export const HIGHLIGHT_OPTIONS: { value: HighlightColor; label: string }[] = [
  { value: 'amber', label: 'Amber highlight' },
  { value: 'sage', label: 'Sage highlight' },
  { value: 'rose', label: 'Rose highlight' },
];

/** One reading page palette (paper / sepia / night). */
export type ReadingPalette = (typeof ReaderPalettes)[keyof typeof ReaderPalettes];

/**
 * Page palette per `ReaderTheme`. The shared palette key stays `night`
 * (design docs §2); the theme type calls it `dark`, so map it here instead of
 * renaming either side.
 */
export const readerThemePalettes: Record<ReaderTheme, ReadingPalette> = {
  paper: ReaderPalettes.paper,
  sepia: ReaderPalettes.sepia,
  night: ReaderPalettes.night,
};

const HIGHLIGHT_INK_KEYS = {
  amber: 'highlightAmber',
  sage: 'highlightSage',
  rose: 'highlightRose',
} as const;

/** Resolve the muted highlight ink for a color name inside a page palette. */
export function highlightInk(palette: ReadingPalette, color: HighlightColor): string {
  return palette[HIGHLIGHT_INK_KEYS[color]];
}

/**
 * Reading scale and gesture timing (design docs §3: 16–26 pt, 1.5 / 1.62 / 1.8).
 * At the default 19 pt this resolves to the frames' 20/31 opening, 26/32
 * heading, 21/26 subheading, and 22/32 pull quote.
 */
export const ReaderReading = {
  fontSizeMin: 16,
  fontSizeMax: 26,
  fontSizeDefault: 19,
  lineSpacingDefault: 1.62,
  openingBump: 1,
  headingBump: 7,
  subheadingBump: 2,
  quoteBump: 3,
  headingLineRatio: 1.24,
  quoteLineRatio: 1.45,
  headingLetterSpacing: -0.3,
  bodyWeight: '400',
  headingWeight: '600',
  longPressMs: 220,
  relocateDebounceMs: Motion.quick,
} as const;

/** Reader-only text styles; everything else uses `textStyles` variants. */
export const ReaderType = {
  headerTitle: {
    fontFamily: Fonts.serif,
    fontSize: 16,
    lineHeight: 20,
    fontWeight: '600',
    letterSpacing: -0.2,
    textAlign: 'center',
  },
  headerAuthor: {
    fontFamily: Fonts.sans,
    fontSize: 11,
    lineHeight: 14,
    textAlign: 'center',
  },
  chapterLabel: {
    fontFamily: Fonts.sans,
    fontSize: 10,
    lineHeight: 14,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  chapterKicker: {
    fontFamily: Fonts.sans,
    fontSize: 10,
    lineHeight: 14,
    fontWeight: '700',
    letterSpacing: 1.4,
    textTransform: 'uppercase',
  },
  chapterTitle: {
    fontFamily: Fonts.serif,
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '600',
    letterSpacing: -0.5,
  },
  chapterSubtitle: {
    fontFamily: Fonts.serif,
    fontSize: 15,
    lineHeight: 21,
    fontStyle: 'italic',
  },
  toolLabel: {
    fontFamily: Fonts.sans,
    fontSize: 10,
    lineHeight: 13,
    fontWeight: '600',
  },
  themeAa: {
    fontFamily: Fonts.serif,
    fontSize: 26,
    lineHeight: 30,
    fontWeight: '600',
  },
  themeLabel: {
    fontFamily: Fonts.sans,
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '600',
  },
  passageQuote: {
    fontFamily: Fonts.serif,
    fontSize: 18,
    lineHeight: 28,
    fontStyle: 'italic',
  },
  noteInput: {
    fontFamily: Fonts.sans,
    fontSize: 15,
    lineHeight: 21,
  },
  outlineMeta: {
    fontFamily: Fonts.sans,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '400',
  },
  outlineRow: {
    fontFamily: Fonts.sans,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
  },
  outlineRowActive: {
    fontFamily: Fonts.sans,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
  },
} as const;

/** Control sizes for the reader surface and its sheets. */
export const ReaderControl = {
  headerButton: 40,
  headerIcon: 22,
  toolbarHeight: 64,
  stepperButton: 38,
  rowButton: 34,
  toolMinHeight: 48,
  themeOptionMinHeight: 92,
  themeCheck: 18,
  swatchWidth: 54,
  swatchHeight: 44,
  swatchDot: 8,
  bookmarkIcon: 38,
  noteInputMinHeight: 110,
  removeMinHeight: 44,
  deleteNoteMinHeight: 32,
  annotationSwatchWidth: 6,
  stepperValueMinWidth: 24,
  emptyIcon: 26,
  chapterRowMinHeight: 62,
  chapterNumber: 34,
  outlineRowMinHeight: 42,
  outlineChevron: 16,
} as const;

/** Reader layout dimensions (design docs §4: the toolbar reserves 170 px). */
export const ReaderLayout = {
  toolbarClearance: 170,
  toolbarMaxWidth: 520,
  railHeight: 2,
  ornamentWidth: 32,
  quoteBorderWidth: 2,
  quoteRuleInsetTop: 5,
  quoteRuleInsetBottom: 1,
  paragraphGap: 10,
  highlightBleed: 6,
  highlightTopInset: 3,
  highlightRadius: 6,
  scrollThrottleMs: 16,
  activeBorderWidth: 2,
  swatchBorderWidth: 2,
  badgeTop: -5,
  badgeRight: -12,
  toolGap: 3,
  headerCopyGap: 1,
  outlineIndent: 18,
  outlineNestedIndent: 34,
  outlineDashWidth: 12,
  outlineDashGap: 10,
  outlineDashMutedOpacity: 0.45,
  pdfPageWidth: 390,
  pdfPageHeight: 552,
  contentsSheetTop: 300,
  contentsSheetHeader: 80,
} as const;

/** Tolerance (in percent points) for treating a saved bookmark as the current spot. */
export const BOOKMARK_THRESHOLD = 2;
