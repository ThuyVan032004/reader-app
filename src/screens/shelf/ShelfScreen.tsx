import { useState } from 'react';
import { View } from 'react-native';

import { AppBottomSheet, AppIcon, AppText } from '@/components';
import { Space } from '@/constants';
import { useTheme } from '@/hooks';
import { importOptions, mockBooks } from './mocks';

import { AccountPanel, EmptyShelf, ImportOptionList, ShelfGrid, ShelfHeader, ShelfToolbar, styles } from './containers';

export function ShelfScreen() {
  const colors = useTheme();
  const [query, setQuery] = useState('');
  const [importOpen, setImportOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const trimmedQuery = query.trim().toLowerCase();
  const books = mockBooks.map((book) => ({
    id: book.id,
    title: book.title,
    author: book.author,
    format: book.format as 'epub' | 'pdf',
    pages: Math.max(120, book.chapters.length * 14),
    coverTheme: book.cover.motif,
    progress: book.percent / 100,
  }));
  const queriedBooks = trimmedQuery
    ? books.filter((book) => `${book.title} ${book.author}`.toLowerCase().includes(trimmedQuery))
    : books;

  return (
    <View style={styles.page}>
      <ShelfHeader displayName="Reader" onOpenAccount={() => setAccountOpen(true)} />

      <ShelfToolbar
        bookCount={mockBooks.length}
        query={query}
        onQueryChange={setQuery}
        onAdd={() => setImportOpen(true)}
      />

      {queriedBooks.length > 0 ? (
        <ShelfGrid books={queriedBooks} />
      ) : (
        <EmptyShelf query={query.trim()} onClearOrAdd={query.trim() ? () => setQuery('') : () => setImportOpen(true)} />
      )}

      <AppBottomSheet
        visible={importOpen}
        onClose={() => setImportOpen(false)}
        title="Add a book"
        subtitle="Bring a PDF or EPUB onto your shelf."
      >
        <View style={styles.importList}>
          <ImportOptionList options={importOptions} />
        </View>
        <View style={[styles.sheetNote, { backgroundColor: colors.surfaceSunken }]}>
          <AppIcon name="timer" size={Space.lg} color={colors.inkMuted} />
          <AppText variant="caption" color="inkMuted" style={styles.sheetNoteText}>
            Files land on your shelf with their name and size. Pages open as a demo excerpt until the PDF/EPUB renderer
            is wired in.
          </AppText>
        </View>
      </AppBottomSheet>

      <AppBottomSheet visible={accountOpen} onClose={() => setAccountOpen(false)} title="Your account">
        <AccountPanel displayName="Reader" readingSince="today" onSignOut={() => setAccountOpen(false)} />
      </AppBottomSheet>
    </View>
  );
}
