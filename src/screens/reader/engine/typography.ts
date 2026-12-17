import { ReaderReading } from '@/constants';

import type { BlockKind } from '../types';

export interface BlockTypography {
  fontSize: number;
  lineHeight: number;
  fontWeight: string;
  italic: boolean;
  letterSpacing: number;
  ink: 'text' | 'textSoft' | 'accent';
}

const SIZE_BUMP: Record<BlockKind, number> = {
  body: 0,
  opening: ReaderReading.openingBump,
  heading: ReaderReading.headingBump,
  subheading: ReaderReading.subheadingBump,
  quote: ReaderReading.quoteBump,
};

export const BLOCK_KINDS: BlockKind[] = ['body', 'opening', 'heading', 'subheading', 'quote'];

export function isHeadingKind(kind: BlockKind) {
  return kind === 'heading' || kind === 'subheading';
}

export function getBlockTypography(kind: BlockKind, fontSize: number, lineSpacing: number): BlockTypography {
  const size = fontSize + SIZE_BUMP[kind];
  const heading = isHeadingKind(kind);
  const quote = kind === 'quote';
  return {
    fontSize: size,
    lineHeight: heading
      ? Math.round(size * ReaderReading.headingLineRatio)
      : quote
        ? Math.round(size * ReaderReading.quoteLineRatio)
        : fontSize * lineSpacing,
    fontWeight: heading ? ReaderReading.headingWeight : ReaderReading.bodyWeight,
    italic: quote,
    letterSpacing: kind === 'heading' ? ReaderReading.headingLetterSpacing : 0,
    ink: quote ? 'accent' : kind === 'body' ? 'textSoft' : 'text',
  };
}

export const PDF_TYPOGRAPHY = {
  fontSize: ReaderReading.fontSizeDefault,
  lineSpacing: ReaderReading.lineSpacingDefault,
} as const;
