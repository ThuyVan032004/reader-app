import type { HighlightColor } from '@/types';

export type BookFormat = 'epub' | 'pdf';

export type ContentType = 'text' | 'image';

export interface Capabilities {
  reflow: boolean;
  highlight: boolean;
  note: boolean;
  bookmark: boolean;
  search: boolean;
}

export type ReaderPosition = { kind: 'cfi'; locator: string } | { kind: 'page'; pageIndex: number };

export type HighlightAnchor =
  { kind: 'cfi'; cfi: string } | { kind: 'pdf'; pageIndex: number; startOffset: number; endOffset: number };

export type NoteAnchor =
  { kind: 'highlight'; highlightId: string } | { kind: 'cfi'; locator: string } | { kind: 'page'; pageIndex: number };

export interface TocEntry {
  id: string;
  title: string;
  target: ReaderPosition;
  children: TocEntry[];
}

export interface ReaderLocation {
  position: ReaderPosition;
  percent: number;
  page: number;
}

export interface ReaderHighlight {
  id: string;
  bookId: string;
  anchor: HighlightAnchor;
  quote: string;
  contextBefore: string;
  contextAfter: string;
  color: HighlightColor;
}

export interface ReaderNote {
  id: string;
  bookId: string;
  anchor: NoteAnchor;
  content: string;
}

export interface ReaderBookmark {
  id: string;
  bookId: string;
  position: ReaderPosition;
  percent: number;
  chapterTitle: string | null;
}

export interface TextSelection {
  anchor: HighlightAnchor;
  position: ReaderPosition;
  quote: string;
  contextBefore: string;
  contextAfter: string;
  highlightId: string | null;
}

export type BlockKind = 'body' | 'opening' | 'quote' | 'heading' | 'subheading';

export interface MockEpubSection {
  href: string;
  blocks: { kind: BlockKind; text: string }[];
}

export interface MockEpubFile {
  kind: 'epub';
  sections: MockEpubSection[];
  nav: TocEntry[];
  locationCount: number;
}

export interface MockPdfTextItem {
  str: string;
  hasEOL: boolean;
  kind: BlockKind;
  endsBlock: boolean;
}

export interface MockPdfFile {
  kind: 'pdf';
  pages: { items: MockPdfTextItem[] }[];
  outline: TocEntry[];
}

export type MockBookFile = MockEpubFile | MockPdfFile;

export interface ReaderBook {
  id: string;
  title: string;
  author: string;
  format: BookFormat;
  contentType: ContentType;
  pageCount: number | null;
  progress: ReaderPosition;
  file: MockBookFile;
}

export interface ReaderEngineStyle {
  background: string;
  surface: string;
  text: string;
  textSoft: string;
  textMuted: string;
  border: string;
  accent: string;
  accentSoft: string;
  fontSize: number;
  lineSpacing: number;
}

export interface ReaderEngineHighlight {
  id: string;
  anchor: HighlightAnchor;
  ink: string;
}

export type ReaderEngineMessage =
  | { type: 'ready' }
  | { type: 'toc'; entries: TocEntry[] }
  | { type: 'relocated'; location: ReaderLocation }
  | { type: 'select'; selection: TextSelection }
  | { type: 'pressHighlight'; id: string }
  | { type: 'error'; message: string };

export type SheetName = 'contents' | 'bookmarks' | 'notes' | 'appearance' | 'selection' | null;

export type NotesTab = 'highlights' | 'notes';
