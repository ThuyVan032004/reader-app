import { View } from 'react-native';

import { AppButton, AppSearch, AppText } from '@/components';
import { useTheme } from '@/hooks';
import { formatCountLabel, ShelfMetrics } from '../shelf.helper';
import { styles } from './styles';

export interface ShelfToolbarProps {
  bookCount: number;
  query: string;
  onQueryChange: (value: string) => void;
  onAdd: () => void;
}

export function ShelfToolbar({ bookCount, query, onQueryChange, onAdd }: ShelfToolbarProps) {
  const colors = useTheme();
  return (
    <View style={styles.shelfToolbar}>
      <View style={styles.sectionRow}>
        <View>
          <AppText variant="headline">Your shelf</AppText>
          <AppText variant="caption" color="inkMuted">
            {formatCountLabel(bookCount, 'book')}
          </AppText>
        </View>
        <AppButton
          label="+ Add book"
          accessibilityLabel="Add book"
          variant="accent"
          size={ShelfMetrics.addButtonHeight}
          style={[styles.addButton, { borderColor: colors.accentSoft }]}
          labelStyle={styles.addLabel}
          onPress={onAdd}
        />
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
