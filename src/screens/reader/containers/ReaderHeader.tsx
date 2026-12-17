import { router } from 'expo-router';
import type { Dispatch, SetStateAction } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppButton, AppProgressBar, AppText } from '@/components';
import type { ReadingPalette } from '@/constants';
import { BOOKMARK_THRESHOLD, Control, ReaderControl, ReaderLayout, Space } from '@/constants';

import { findChapterTitle } from '../engine';
import { createId } from '../reader.helper';
import type { ReaderBook, ReaderBookmark, ReaderLocation, TocEntry } from '../types';
import { styles } from './styles';

export interface ReaderHeaderProps {
  book: Pick<ReaderBook, 'id' | 'title' | 'author' | 'progress'>;
  location: ReaderLocation | null;
  toc: TocEntry[];
  bookmarks: ReaderBookmark[];
  palette: ReadingPalette;
  onBookmarksChange: Dispatch<SetStateAction<ReaderBookmark[]>>;
}

export function ReaderHeader({ book, location, toc, bookmarks, palette, onBookmarksChange }: ReaderHeaderProps) {
  const insets = useSafeAreaInsets();
  const { title, author } = book;
  const currentPercent = location?.percent ?? 0;
  const currentPage = location?.page ?? 1;
  const progress = currentPercent / 100;
  const currentBookmark = bookmarks.find((item) => Math.abs(item.percent - currentPercent) < BOOKMARK_THRESHOLD);
  const bookmarked = Boolean(currentBookmark);

  function toggleBookmark() {
    if (currentBookmark) {
      onBookmarksChange((items) => items.filter((item) => item.id !== currentBookmark.id));
      return;
    }
    const position = location?.position ?? book.progress;
    onBookmarksChange((items) => [
      ...items,
      {
        id: createId('b'),
        bookId: book.id,
        position,
        percent: currentPercent,
        chapterTitle: findChapterTitle(toc, position),
      },
    ]);
  }

  function handleBack() {
    if (router.canGoBack()) {
      router.back();
    } else router.replace('/');
  }

  return (
    <View
      style={[
        styles.topBar,
        {
          paddingTop: insets.top + Space.sm,
          backgroundColor: palette.surface,
          borderBottomColor: palette.border,
        },
      ]}
    >
      <View style={styles.topRow}>
        <AppButton
          variant="plain"
          iconLeft="back"
          iconSize={ReaderControl.headerIcon}
          size={ReaderControl.headerButton}
          tint={palette.text}
          accessibilityLabel="Back to shelf"
          onPress={handleBack}
        />
        <View style={styles.topCopy}>
          <AppText style={[styles.topTitle, { color: palette.text }]} numberOfLines={1}>
            {title}
          </AppText>
          <AppText style={[styles.topAuthor, { color: palette.textMuted }]} numberOfLines={1}>
            {author}
          </AppText>
        </View>
        <AppButton
          variant="plain"
          iconLeft={bookmarked ? 'bookmark' : 'bookmarkOutline'}
          iconSize={Control.iconButtonIcon}
          size={ReaderControl.headerButton}
          tint={bookmarked ? palette.accent : palette.text}
          accessibilityLabel={bookmarked ? 'Remove bookmark' : 'Bookmark this spot'}
          onPress={toggleBookmark}
        />
      </View>
      <View style={styles.chapterRow}>
        <AppText style={[styles.chapterLabel, { color: palette.accent }]}>
          {Math.round(progress * 100)}% · p. {currentPage}
        </AppText>
      </View>
      <View style={styles.headerRail}>
        <AppProgressBar
          progress={progress}
          height={ReaderLayout.railHeight}
          fillColor={palette.accent}
          trackColor={palette.border}
        />
      </View>
    </View>
  );
}
