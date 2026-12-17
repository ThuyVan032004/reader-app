import type { Dispatch, SetStateAction } from 'react';
import { View } from 'react-native';

import { AppButton, AppIcon, AppPressable, AppText } from '@/components';
import { ReaderControl, Space } from '@/constants';
import { useTheme } from '@/hooks';

import type { ReaderBookmark, ReaderPosition } from '../types';
import { styles } from './styles';

export interface BookmarksPanelProps {
  bookmarks: ReaderBookmark[];
  onJump: (position: ReaderPosition) => void;
  onBookmarksChange: Dispatch<SetStateAction<ReaderBookmark[]>>;
}

export function BookmarksPanel({ bookmarks, onJump, onBookmarksChange }: BookmarksPanelProps) {
  const colors = useTheme();

  function deleteBookmark(id: string) {
    onBookmarksChange((items) => items.filter((item) => item.id !== id));
  }

  if (bookmarks.length === 0) {
    return (
      <View style={styles.sheetEmpty}>
        <AppIcon name="bookmarkOutline" size={ReaderControl.emptyIcon} color={colors.inkMuted} />
        <AppText variant="smallStrong">No bookmarks yet</AppText>
        <AppText variant="caption" color="inkMuted" style={styles.center}>
          Tap the bookmark icon in the header to mark this spot.
        </AppText>
      </View>
    );
  }

  return (
    <>
      {bookmarks.map((bookmark) => (
        <View
          key={bookmark.id}
          style={[
            styles.listRow,
            {
              backgroundColor: colors.surfaceSunken,
              borderColor: colors.border,
            },
          ]}
        >
          <AppPressable
            accessibilityLabel={`Jump to ${bookmark.chapterTitle ?? 'bookmark'}, ${Math.round(bookmark.percent)} percent`}
            onPress={() => onJump(bookmark.position)}
            style={styles.rowMain}
          >
            <View style={[styles.bookmarkIcon, { backgroundColor: colors.surface }]}>
              <AppIcon name="bookmark" size={Space.lg + Space.xxs} color={colors.accent} />
            </View>
            <View style={styles.flex}>
              <AppText variant="bodyStrong" numberOfLines={1}>
                {bookmark.chapterTitle ?? `${Math.round(bookmark.percent)}%`}
              </AppText>
              <AppText variant="caption" color="inkMuted">
                {Math.round(bookmark.percent)}%
              </AppText>
            </View>
          </AppPressable>
          <AppButton
            iconLeft="trash"
            accessibilityLabel="Delete bookmark"
            onPress={() => deleteBookmark(bookmark.id)}
            variant="ghost"
            size={ReaderControl.rowButton}
          />
        </View>
      ))}
    </>
  );
}
