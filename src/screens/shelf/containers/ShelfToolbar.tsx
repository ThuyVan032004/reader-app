import { View } from 'react-native';

import { AppButton, AppSearch, AppText } from '@/components';
import { formatCountLabel } from '../shelf.helper';
import { styles } from './styles';

export type ShelfToolbarProps = {
  bookCount: number;
  query: string;
  onQueryChange: (value: string) => void;
  onAdd: () => void;
};

export function ShelfToolbar({ bookCount, query, onQueryChange, onAdd }: ShelfToolbarProps) {
  return (
    <View style={styles.shelfToolbar}>
      <View style={styles.sectionRow}>
        <AppText variant="title">Your shelf</AppText>
        <AppText variant="caption" color="inkMuted">
          {formatCountLabel(bookCount, 'book')}
        </AppText>
      </View>
      <View style={styles.actionRow}>
        <AppButton label="Add book" iconRight="add" onPress={onAdd} />
      </View>
      <AppSearch
        value={query}
        onChangeText={onQueryChange}
        placeholder="Search title or author"
        accessibilityLabel="Search your shelf"
      />
    </View>
  );
}
