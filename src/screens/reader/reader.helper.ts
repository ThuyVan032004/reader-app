import type { WebViewMessageEvent } from 'react-native-webview';

import type { ReadingPalette } from '@/constants';
import { highlightInk } from '@/constants';

import { isPointInRange } from './engine';
import type {
  ReaderBook,
  ReaderEngineMessage,
  ReaderEngineStyle,
  ReaderHighlight,
  ReaderNote,
  TextSelection,
  TocEntry,
} from './types';

export function createId(prefix: string) {
  return `${prefix}-${Date.now()}`;
}

export function quoteForNote(note: ReaderNote, highlights: ReaderHighlight[]) {
  if (note.anchor.kind !== 'highlight') return undefined;
  const { highlightId } = note.anchor;
  return highlights.find((item) => item.id === highlightId)?.quote;
}

export function pluralize(count: number, noun: string) {
  return `${count} ${noun}${count === 1 ? '' : 's'}`;
}

export function countSections(entry: TocEntry): number {
  return entry.children.reduce((total, child) => total + 1 + countSections(child), 0);
}

export function toEngineStyle(palette: ReadingPalette, fontSize: number, lineSpacing: number): ReaderEngineStyle {
  return {
    background: palette.background,
    surface: palette.surface,
    text: palette.text,
    textSoft: palette.textSoft,
    textMuted: palette.textMuted,
    border: palette.border,
    accent: palette.accent,
    accentSoft: palette.accentSoft,
    fontSize,
    lineSpacing,
  };
}

export function toEngineHighlights(highlights: ReaderHighlight[], palette: ReadingPalette) {
  return highlights.map((item) => ({
    id: item.id,
    anchor: item.anchor,
    ink: highlightInk(palette, item.color),
  }));
}

export function parseEngineMessage(event: WebViewMessageEvent): ReaderEngineMessage | null {
  try {
    const message = JSON.parse(event.nativeEvent.data) as ReaderEngineMessage;
    return typeof message?.type === 'string' ? message : null;
  } catch {
    return null;
  }
}

export function isInlineDocumentUrl(url: string): boolean {
  return url.startsWith('about:') || url.startsWith('data:');
}

export function noteMatchesTextSelection(note: ReaderNote, textSelection: TextSelection, highlightId: string | null) {
  if (note.anchor.kind === 'highlight') return note.anchor.highlightId === highlightId;
  if (note.anchor.kind === 'cfi' && textSelection.anchor.kind === 'cfi') {
    return isPointInRange(note.anchor.locator, textSelection.anchor.cfi);
  }
  return false;
}

export function standaloneNoteAnchor(
  book: Pick<ReaderBook, 'format'>,
  textSelection: TextSelection
): ReaderNote['anchor'] {
  if (textSelection.position.kind === 'cfi' && book.format === 'epub') {
    return { kind: 'cfi', locator: textSelection.position.locator };
  }
  const pageIndex = textSelection.position.kind === 'page' ? textSelection.position.pageIndex : 0;
  return { kind: 'page', pageIndex };
}

export function noteFormDefaults(note: ReaderNote | undefined): Pick<ReaderNote, 'content'> {
  return { content: note?.content ?? '' };
}
