import { ReaderLayout, Space } from '@/constants';
import { mockBooks } from '@/screens/shelf/mocks';

import { buildPointCfi, getBlockTypography, isHeadingKind, PDF_TYPOGRAPHY } from '../engine';
import type {
  BlockKind,
  MockEpubFile,
  MockPdfFile,
  MockPdfTextItem,
  ReaderBook,
  ReaderPosition,
  TocEntry,
} from '../types';

type MockBook = (typeof mockBooks)[number];
type MockChapter = MockBook['chapters'][number];
interface MockBlock {
  kind: BlockKind;
  text: string;
}

const DEMO_LOCATION_COUNTS: Record<string, number> = {
  'the-art-of-stillness': 208,
};

const MOCK_LINE_CHARS: Record<BlockKind, number> = {
  body: 40,
  opening: 36,
  quote: 28,
  heading: 20,
  subheading: 28,
};

function toBlocks(chapter: MockChapter): MockBlock[] {
  return chapter.paragraphs.map((paragraph) => ({
    kind: 'kind' in paragraph ? (paragraph.kind as BlockKind) : 'body',
    text: paragraph.text,
  }));
}

function buildOutline(
  chapters: MockChapter[],
  targetOf: (chapterIndex: number, blockIndex: number) => ReaderPosition
): TocEntry[] {
  return chapters.map((chapter, chapterIndex) => {
    const entry: TocEntry = {
      id: `toc-${chapterIndex}`,
      title: chapter.title,
      target: targetOf(chapterIndex, 0),
      children: [],
    };
    toBlocks(chapter).forEach((block, blockIndex) => {
      if (!isHeadingKind(block.kind)) return;
      const node: TocEntry = {
        id: `toc-${chapterIndex}-${blockIndex}`,
        title: block.text,
        target: targetOf(chapterIndex, blockIndex),
        children: [],
      };
      const parent = entry.children.at(-1);
      if (block.kind === 'subheading' && parent) parent.children.push(node);
      else entry.children.push(node);
    });
    return entry;
  });
}

function buildEpubFile(book: MockBook): MockEpubFile {
  return {
    kind: 'epub',
    sections: book.chapters.map((chapter, index) => ({
      href: `chapter-${index + 1}.xhtml`,
      blocks: toBlocks(chapter),
    })),
    nav: buildOutline(book.chapters, (chapter, block) => ({
      kind: 'cfi',
      locator: buildPointCfi(chapter, block, 0),
    })),
    locationCount: DEMO_LOCATION_COUNTS[book.id] ?? Math.max(120, book.chapters.length * 14),
  };
}

function wrapLines(text: string, width: number) {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    if (line && line.length + word.length + 1 > width) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function buildPdfFile(book: MockBook): MockPdfFile {
  const capacity = ReaderLayout.pdfPageHeight - Space.xl * 2;
  const pages: { items: MockPdfTextItem[] }[] = [];
  const blockPages: number[][] = [];
  let items: MockPdfTextItem[] = [];
  let used = 0;

  const breakPage = () => {
    if (items.length > 0) pages.push({ items });
    items = [];
    used = 0;
  };

  book.chapters.forEach((chapter, chapterIndex) => {
    breakPage();
    blockPages[chapterIndex] = [];
    toBlocks(chapter).forEach((block, blockIndex) => {
      const type = getBlockTypography(block.kind, PDF_TYPOGRAPHY.fontSize, PDF_TYPOGRAPHY.lineSpacing);
      const lines = wrapLines(block.text, MOCK_LINE_CHARS[block.kind]);
      lines.forEach((str, lineIndex) => {
        const lead = lineIndex === 0 && isHeadingKind(block.kind) && used > 0 ? Space.md : 0;
        if (used + lead + type.lineHeight > capacity) breakPage();
        if (lineIndex === 0) blockPages[chapterIndex][blockIndex] = pages.length;
        const endsBlock = lineIndex === lines.length - 1;
        items.push({ str, hasEOL: true, kind: block.kind, endsBlock });
        used += (used > 0 ? lead : 0) + type.lineHeight + (endsBlock ? ReaderLayout.paragraphGap : 0);
      });
    });
  });
  breakPage();

  return {
    kind: 'pdf',
    pages,
    outline: buildOutline(book.chapters, (chapter, block) => ({
      kind: 'page',
      pageIndex: blockPages[chapter]?.[block] ?? 0,
    })),
  };
}

function progressOf(file: MockEpubFile | MockPdfFile, percent: number): ReaderPosition {
  if (file.kind === 'pdf') {
    return { kind: 'page', pageIndex: Math.floor(((file.pages.length - 1) * percent) / 100) };
  }
  const blocks = file.sections.flatMap((section, spine) => section.blocks.map((_, block) => ({ spine, block })));
  const target = blocks[Math.floor(((blocks.length - 1) * percent) / 100)] ?? blocks[0];
  return { kind: 'cfi', locator: buildPointCfi(target.spine, target.block, 0) };
}

export const readerBooks: ReaderBook[] = mockBooks.map((book) => {
  const file = book.format === 'pdf' ? buildPdfFile(book) : buildEpubFile(book);
  return {
    id: book.id,
    title: book.title,
    author: book.author,
    format: file.kind,
    contentType: 'text',
    pageCount: file.kind === 'pdf' ? file.pages.length : null,
    progress: progressOf(file, book.percent),
    file,
  };
});

export function findReaderBook(bookId: string): ReaderBook | undefined {
  return readerBooks.find((book) => book.id === bookId);
}
