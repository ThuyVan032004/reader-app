import type { HighlightColor } from '@/types';

import { buildPdfPageText, buildPointCfi, buildRangeCfi, findChapterTitle, HIGHLIGHT_CONTEXT_CHARS } from '../engine';
import type { ReaderBook, ReaderBookmark, ReaderHighlight, ReaderNote, ReaderPosition } from '../types';
import { readerBooks } from './reader-book.mock';

function bookById(id: string) {
  const book = readerBooks.find((item) => item.id === id);
  if (!book) throw new Error(`Missing mock book ${id}`);
  return book;
}

function quoteParts(text: string, start: number, end: number) {
  return {
    quote: text.slice(start, end),
    contextBefore: text.slice(Math.max(0, start - HIGHLIGHT_CONTEXT_CHARS), start),
    contextAfter: text.slice(end, end + HIGHLIGHT_CONTEXT_CHARS),
  };
}

function epubHighlight(
  book: ReaderBook,
  id: string,
  spine: number,
  block: number,
  phrase: string | null,
  color: HighlightColor
): ReaderHighlight {
  if (book.file.kind !== 'epub') throw new Error(`${book.id} is not an EPUB`);
  const text = book.file.sections[spine].blocks[block].text;
  const start = phrase ? Math.max(0, text.indexOf(phrase)) : 0;
  const end = phrase ? start + phrase.length : text.length;
  return {
    id,
    bookId: book.id,
    anchor: {
      kind: 'cfi',
      cfi: buildRangeCfi({ spine, block, offset: start }, { block, offset: end }),
    },
    ...quoteParts(text, start, end),
    color,
  };
}

function pdfHighlight(
  book: ReaderBook,
  id: string,
  pageIndex: number,
  phrase: string,
  color: HighlightColor
): ReaderHighlight {
  if (book.file.kind !== 'pdf') throw new Error(`${book.id} is not a PDF`);
  const text = buildPdfPageText(book.file.pages[pageIndex].items);
  const start = Math.max(0, text.indexOf(phrase));
  const end = start + phrase.length;
  return {
    id,
    bookId: book.id,
    anchor: { kind: 'pdf', pageIndex, startOffset: start, endOffset: end },
    ...quoteParts(text, start, end),
    color,
  };
}

const stillness = bookById('the-art-of-stillness');
const slowMornings = bookById('slow-mornings');

function firstPdfBodyLine(book: ReaderBook, pageIndex: number) {
  if (book.file.kind !== 'pdf') return '';
  const items = book.file.pages[pageIndex]?.items ?? [];
  const line = items.find((item) => item.kind === 'opening') ?? items.find((item) => item.kind === 'body');
  return line?.str ?? '';
}

function mockBookmark(book: ReaderBook, id: string, position: ReaderPosition, percent: number): ReaderBookmark {
  const toc = book.file.kind === 'epub' ? book.file.nav : book.file.outline;
  return { id, bookId: book.id, position, percent, chapterTitle: findChapterTitle(toc, position) };
}

export const mockHighlights: ReaderHighlight[] = [
  epubHighlight(stillness, 'h-stillness-1', 0, 1, 'nothing of you. No clock, no screen, no', 'amber'),
  epubHighlight(stillness, 'h-stillness-2', 1, 3, null, 'sage'),
  pdfHighlight(slowMornings, 'h-mornings-1', 0, firstPdfBodyLine(slowMornings, 0), 'amber'),
];

export const mockNotes: ReaderNote[] = [
  {
    id: 'n-stillness-1',
    bookId: stillness.id,
    anchor: { kind: 'cfi', locator: buildPointCfi(1, 2, 0) },
    content:
      'This is the line I want to remember when the day gets loud. Ten minutes after lunch, phone in the other room.',
  },
  {
    id: 'n-mornings-1',
    bookId: slowMornings.id,
    anchor: { kind: 'page', pageIndex: 1 },
    content: 'Try this tomorrow before opening the laptop.',
  },
];

export const mockBookmarks: ReaderBookmark[] = [
  mockBookmark(stillness, 'b-stillness-1', stillness.progress, 42),
  mockBookmark(stillness, 'b-stillness-2', { kind: 'cfi', locator: buildPointCfi(2, 0, 0) }, 56),
  mockBookmark(slowMornings, 'b-mornings-1', { kind: 'page', pageIndex: 1 }, 12),
];
