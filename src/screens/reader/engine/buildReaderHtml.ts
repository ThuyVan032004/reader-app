import { Borders, ReaderLayout, ReaderReading, Space } from '@/constants';

import type { ContentType, MockBookFile, ReaderEngineHighlight, ReaderEngineStyle, ReaderPosition } from '../types';
import { EPUB_ADAPTER_SCRIPT, PDF_ADAPTER_SCRIPT } from './adapterScripts';
import { CORE_SCRIPT, PRELUDE_SCRIPT } from './coreScript';
import { buildReaderCss } from './readerCss';

export const HIGHLIGHT_CONTEXT_CHARS = 30;

export interface ReaderHtmlInput {
  file: MockBookFile;
  contentType: ContentType;
  initial: ReaderPosition | null;
  style: ReaderEngineStyle;
  highlights: ReaderEngineHighlight[];
  bottomPadding: number;
}

function serialize(value: unknown) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

export function buildReaderHtml(input: ReaderHtmlInput) {
  const format = input.file.kind;
  const boot = {
    file: input.file,
    contentType: input.contentType,
    initial: input.initial,
    highlights: input.highlights,
    previewInk: input.style.accentSoft,
    metrics: {
      bleed: ReaderLayout.highlightBleed,
      topInset: ReaderLayout.highlightTopInset,
      thin: Borders.thin,
      longPressMs: ReaderReading.longPressMs,
      slop: Space.sm,
      debounceMs: ReaderReading.relocateDebounceMs,
      contextChars: HIGHLIGHT_CONTEXT_CHARS,
      pageWidth: ReaderLayout.pdfPageWidth,
      pageHeight: ReaderLayout.pdfPageHeight,
      scrollMargin: format === 'epub' ? Space.xl : Space.md,
    },
  };

  return [
    '<!doctype html><html><head><meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">',
    `<style id="theme">${buildReaderCss(input.style, format, input.bottomPadding)}</style>`,
    '</head><body><div id="root"><div id="marks"></div><div id="content"></div></div>',
    `<script>window.__READER_BOOT__=${serialize(boot)};</script>`,
    `<script>${PRELUDE_SCRIPT}</script>`,
    `<script>${format === 'epub' ? EPUB_ADAPTER_SCRIPT : PDF_ADAPTER_SCRIPT}</script>`,
    `<script>${CORE_SCRIPT}</script>`,
    '</body></html>',
  ].join('');
}

export function buildInjection(method: string, payload: unknown) {
  return `window.reader&&window.reader.${method}(${serialize(payload)});true;`;
}
