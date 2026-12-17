import { Image, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { AppText } from '@/components';
import type { Book } from '../types';
import { resolveCoverTheme } from '../shelf.helper';
import { Motif } from './Motif';
import { styles } from './styles';

export interface BookCoverProps {
  book: Book;
  style?: StyleProp<ViewStyle>;
}

export function BookCover({ book, style }: BookCoverProps) {
  const cover = resolveCoverTheme(book.coverTheme);
  const hasCoverImage = Boolean(book.coverPath);

  return (
    <View
      accessibilityLabel={`${book.title} by ${book.author}`}
      style={[
        styles.cover,
        !hasCoverImage && {
          backgroundColor: cover.from,
          experimental_backgroundImage: `linear-gradient(155deg, ${cover.from} 0%, ${cover.to} 100%)`,
        },
        style,
      ]}
    >
      {hasCoverImage ? (
        <Image source={{ uri: book.coverPath }} resizeMode="cover" style={StyleSheet.absoluteFill} />
      ) : null}
      <View style={styles.spine} />
      <View style={styles.topSheen} />
      {!hasCoverImage ? <Motif book={book} /> : null}

      {!hasCoverImage ? (
        <>
          <View style={styles.copy}>
            <AppText style={[styles.coverTitle, { color: cover.ink }]} numberOfLines={3}>
              {book.title}
            </AppText>
          </View>

          <AppText style={[styles.author, { color: cover.ink }]} numberOfLines={1}>
            {book.author}
          </AppText>
        </>
      ) : null}
    </View>
  );
}
