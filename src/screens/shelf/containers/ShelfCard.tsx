import { View } from 'react-native';

import { AppBadge, AppPressable, AppProgressBar, AppText } from '@/components';
import { Space } from '@/constants';
import { useTheme } from '@/hooks';
import type { Book } from '../types';
import { BookCover } from './BookCover';
import { getBookStatus, getStatusLabel } from '../shelf.helper';
import { styles } from './styles';

export interface ShelfCardProps {
  book: Book;
  onPress: () => void;
}

export function ShelfCard({ book, onPress }: ShelfCardProps) {
  const colors = useTheme();
  const status = getBookStatus(book.progress);
  const finished = status === 'finished';

  return (
    <AppPressable
      accessibilityLabel={`${book.title} by ${book.author}. ${getStatusLabel(book.progress)}.`}
      onPress={onPress}
      pressedStyle={styles.cardPressed}
    >
      <View style={styles.card}>
        <BookCover book={book} />

        <View style={styles.meta}>
          <AppText variant="smallStrong" numberOfLines={2} style={styles.cardTitle}>
            {book.title}
          </AppText>
          <AppText variant="caption" color="inkMuted" numberOfLines={1}>
            {book.author}
          </AppText>
          <View style={styles.formatRow}>
            <AppBadge
              variant="tag"
              label={book.format.toUpperCase()}
              backgroundColor={colors.surfaceSunken}
              textColor={colors.inkMuted}
              style={styles.formatTag}
              labelStyle={styles.formatLabel}
            />
            {book.pages !== undefined ? (
              <AppText variant="caption" color="inkMuted">
                {book.pages} pp
              </AppText>
            ) : null}
          </View>

          {!finished ? (
            <View style={styles.progressRow}>
              <View style={styles.progressFill}>
                <AppProgressBar
                  progress={book.progress}
                  height={Space.xxs + Space.xxs}
                  fillColor={status === 'unread' ? colors.borderStrong : colors.accent}
                />
              </View>
              <AppText variant="caption" color="inkMuted">
                {Math.round(book.progress * 100)}%
              </AppText>
            </View>
          ) : (
            <AppText variant="caption" color="sage">
              Ready to revisit
            </AppText>
          )}
        </View>
      </View>
    </AppPressable>
  );
}
