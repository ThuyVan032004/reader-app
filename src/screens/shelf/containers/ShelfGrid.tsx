import { View } from 'react-native';

import type { Book } from '../types';
import { ShelfCard } from './ShelfCard';
import { openReader } from '../shelf.helper';
import { styles } from './styles';

export interface ShelfGridProps {
  books: Book[];
}

export function ShelfGrid({ books }: ShelfGridProps) {
  return (
    <View style={styles.grid}>
      {books.map((book) => (
        <View key={book.id} style={styles.gridItem}>
          <ShelfCard book={book} onPress={() => openReader(book.id)} />
        </View>
      ))}
    </View>
  );
}
