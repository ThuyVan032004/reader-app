import { StatusBar } from 'expo-status-bar';
import { useRef, useState } from 'react';
import { View } from 'react-native';

import { AppBottomSheet } from '@/components';
import { ReaderPalettes, ReaderReading } from '@/constants';
import { useColorScheme } from '@/hooks';
import type { ReaderTheme } from '@/types';

import {
  AnnotationsPanel,
  AppearancePanel,
  BookmarksPanel,
  ContentsPanel,
  ReaderContent,
  ReaderHeader,
  ReaderToolbar,
  SelectionPanel,
  styles,
} from './containers';
import type { ReaderContentHandle } from './containers';
import { getCapabilities } from './engine';
import { findReaderBook, mockBookmarks, mockHighlights, mockNotes } from './mocks';
import { pluralize } from './reader.helper';
import type {
  ReaderBookmark,
  ReaderHighlight,
  ReaderLocation,
  ReaderNote,
  ReaderPosition,
  TextSelection,
  SheetName,
  TocEntry,
} from './types';

export function ReaderScreen({ bookId }: { bookId: string }) {
  const content = useRef<ReaderContentHandle>(null);
  const scheme = useColorScheme();
  const [readerTheme, setReaderTheme] = useState<ReaderTheme>(scheme === 'dark' ? 'night' : 'paper');
  const [fontSize, setFontSize] = useState<number>(ReaderReading.fontSizeDefault);
  const [lineSpacing, setLineSpacing] = useState<number>(ReaderReading.lineSpacingDefault);
  const [sheet, setSheet] = useState<SheetName>(null);
  const [textSelection, setTextSelection] = useState<TextSelection | null>(null);
  const [toc, setToc] = useState<TocEntry[]>([]);
  const [location, setLocation] = useState<ReaderLocation | null>(null);
  const [highlights, setHighlights] = useState<ReaderHighlight[]>(() =>
    mockHighlights.filter((item) => item.bookId === bookId)
  );
  const [notes, setNotes] = useState<ReaderNote[]>(() => mockNotes.filter((item) => item.bookId === bookId));
  const [bookmarks, setBookmarks] = useState<ReaderBookmark[]>(() =>
    mockBookmarks.filter((item) => item.bookId === bookId)
  );

  const book = findReaderBook(bookId);
  if (!book) return null;

  const capabilities = getCapabilities(book);
  const palette = ReaderPalettes[capabilities.reflow ? readerTheme : 'paper'];

  function closeSheet() {
    if (sheet === 'selection') {
      content.current?.clearTextSelection();
      setTextSelection(null);
    }
    setSheet(null);
  }

  function openTextSelection(next: TextSelection) {
    setTextSelection(next);
    setSheet('selection');
  }

  function removeHighlight(id: string) {
    setHighlights((items) => items.filter((item) => item.id !== id));
    closeSheet();
  }

  function removeNote(id: string) {
    setNotes((items) => items.filter((item) => item.id !== id));
  }

  function jumpTo(position: ReaderPosition) {
    content.current?.goTo(position);
    setSheet(null);
  }

  return (
    <View style={[styles.root, { backgroundColor: palette.background }]}>
      <StatusBar />

      <ReaderHeader
        book={book}
        location={location}
        toc={toc}
        bookmarks={bookmarks}
        palette={palette}
        onBookmarksChange={setBookmarks}
      />

      <ReaderContent
        ref={content}
        book={book}
        palette={palette}
        fontSize={fontSize}
        lineSpacing={lineSpacing}
        highlights={highlights}
        onToc={setToc}
        onRelocated={setLocation}
        onSelectText={openTextSelection}
      />

      <ReaderToolbar
        sheet={sheet}
        bookmarkCount={bookmarks.length}
        annotationCount={highlights.length + notes.length}
        palette={palette}
        onOpenSheet={setSheet}
      />

      {toc.length > 0 ? (
        <AppBottomSheet
          visible={sheet === 'contents'}
          onClose={closeSheet}
          title="Contents"
          subtitle={`${book.title} · ${pluralize(toc.length, 'chapter')}`}
        >
          <ContentsPanel toc={toc} position={location?.position ?? book.progress} onSelect={jumpTo} />
        </AppBottomSheet>
      ) : null}

      <AppBottomSheet visible={sheet === 'bookmarks'} onClose={closeSheet} title="Bookmarks">
        <BookmarksPanel bookmarks={bookmarks} onJump={jumpTo} onBookmarksChange={setBookmarks} />
      </AppBottomSheet>

      <AppBottomSheet visible={sheet === 'notes'} onClose={closeSheet} title="Highlights & notes">
        <AnnotationsPanel
          highlights={highlights}
          notes={notes}
          toc={toc}
          palette={palette}
          onJump={jumpTo}
          onDeleteHighlight={removeHighlight}
          onDeleteNote={removeNote}
        />
      </AppBottomSheet>

      <AppBottomSheet visible={sheet === 'appearance'} onClose={closeSheet} title="Reading comfort">
        <AppearancePanel
          themeName={readerTheme}
          reflow={capabilities.reflow}
          fontSize={fontSize}
          lineSpacing={lineSpacing}
          palette={palette}
          onThemeChange={setReaderTheme}
          onFontSizeChange={setFontSize}
          onLineSpacingChange={setLineSpacing}
        />
      </AppBottomSheet>

      <AppBottomSheet visible={sheet === 'selection'} onClose={closeSheet} title="This passage">
        <SelectionPanel
          book={book}
          textSelection={textSelection}
          highlightEnabled={capabilities.highlight}
          highlights={highlights}
          notes={notes}
          palette={palette}
          onHighlightsChange={setHighlights}
          onNotesChange={setNotes}
          onRemoveHighlight={removeHighlight}
          onRemoveNote={removeNote}
          onClose={closeSheet}
        />
      </AppBottomSheet>
    </View>
  );
}
