import type {
  Capabilities,
  HighlightAnchor,
  MockPdfTextItem,
  NoteAnchor,
  ReaderBook,
  ReaderHighlight,
  ReaderPosition,
  TocEntry,
} from '../types';

type CfiPoint = { spine: number; block: number; offset: number };

const POINT_CFI = /^epubcfi\(\/6\/(\d+)!\/4\/(\d+)\/1:(\d+)\)$/;
const RANGE_CFI = /^epubcfi\(\/6\/(\d+)!\/4,\/(\d+)\/1:(\d+),\/(\d+)\/1:(\d+)\)$/;

const toStep = (index: number) => (index + 1) * 2;
const fromStep = (step: string) => Number(step) / 2 - 1;

export function buildPointCfi(spine: number, block: number, offset: number) {
  return `epubcfi(/6/${toStep(spine)}!/4/${toStep(block)}/1:${offset})`;
}

export function buildRangeCfi(start: CfiPoint, end: Omit<CfiPoint, 'spine'>) {
  return `epubcfi(/6/${toStep(start.spine)}!/4,/${toStep(start.block)}/1:${start.offset},/${toStep(end.block)}/1:${end.offset})`;
}

export function parsePointCfi(cfi: string): CfiPoint | null {
  const match = POINT_CFI.exec(cfi);
  if (!match) return null;
  return { spine: fromStep(match[1]), block: fromStep(match[2]), offset: Number(match[3]) };
}

export function parseRangeCfi(cfi: string): { start: CfiPoint; end: CfiPoint } | null {
  const match = RANGE_CFI.exec(cfi);
  if (!match) return null;
  const spine = fromStep(match[1]);
  return {
    start: { spine, block: fromStep(match[2]), offset: Number(match[3]) },
    end: { spine, block: fromStep(match[4]), offset: Number(match[5]) },
  };
}

export function buildPdfPageText(items: MockPdfTextItem[]) {
  return items.map((item) => item.str + (item.hasEOL ? '\n' : '')).join('');
}

export function getCapabilities(book: Pick<ReaderBook, 'format' | 'contentType'>): Capabilities {
  const isText = book.contentType === 'text';
  return {
    reflow: book.format === 'epub' && isText,
    highlight: isText,
    note: true,
    bookmark: true,
    search: isText,
  };
}

export function positionOfAnchor(anchor: HighlightAnchor): ReaderPosition {
  if (anchor.kind === 'pdf') return { kind: 'page', pageIndex: anchor.pageIndex };
  const range = parseRangeCfi(anchor.cfi);
  return {
    kind: 'cfi',
    locator: range ? buildPointCfi(range.start.spine, range.start.block, range.start.offset) : anchor.cfi,
  };
}

export function positionOfNote(anchor: NoteAnchor, highlights: ReaderHighlight[]): ReaderPosition | null {
  if (anchor.kind === 'cfi') return { kind: 'cfi', locator: anchor.locator };
  if (anchor.kind === 'page') return { kind: 'page', pageIndex: anchor.pageIndex };
  const highlight = highlights.find((item) => item.id === anchor.highlightId);
  return highlight ? positionOfAnchor(highlight.anchor) : null;
}

function comparePositions(a: ReaderPosition, b: ReaderPosition) {
  if (a.kind === 'page' && b.kind === 'page') return a.pageIndex - b.pageIndex;
  if (a.kind === 'cfi' && b.kind === 'cfi') {
    const left = parsePointCfi(a.locator);
    const right = parsePointCfi(b.locator);
    if (!left || !right) return 0;
    return left.spine - right.spine || left.block - right.block || left.offset - right.offset;
  }
  return 0;
}

export function isPointInRange(locator: string, cfi: string) {
  const point = parsePointCfi(locator);
  const range = parseRangeCfi(cfi);
  if (!point || !range || point.spine !== range.start.spine) return false;
  const after =
    point.block > range.start.block || (point.block === range.start.block && point.offset >= range.start.offset);
  const before = point.block < range.end.block || (point.block === range.end.block && point.offset <= range.end.offset);
  return after && before;
}

export function flattenToc(entries: TocEntry[], depth = 0): (TocEntry & { depth: number })[] {
  return entries.flatMap((entry) => [{ ...entry, depth }, ...flattenToc(entry.children, depth + 1)]);
}

export function findTocPath(entries: TocEntry[], position: ReaderPosition | null): TocEntry[] {
  if (!position) return [];
  let path: TocEntry[] = [];
  const walk = (items: TocEntry[], trail: TocEntry[]) => {
    for (const entry of items) {
      if (comparePositions(entry.target, position) > 0) return;
      path = [...trail, entry];
      walk(entry.children, path);
    }
  };
  walk(entries, []);
  return path;
}

export function findChapterTitle(entries: TocEntry[], position: ReaderPosition | null) {
  return findTocPath(entries, position)[0]?.title ?? null;
}
