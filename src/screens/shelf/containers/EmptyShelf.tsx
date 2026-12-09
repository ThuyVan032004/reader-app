import { View } from 'react-native';

import { AppButton, AppCard, AppIcon, AppText } from '@/components';
import { Space } from '@/constants';
import { useTheme } from '@/hooks';
import { styles } from './styles';

export type EmptyShelfProps = {
  query: string;
  onClearOrAdd: () => void;
};

export function EmptyShelf({ query, onClearOrAdd }: EmptyShelfProps) {
  const colors = useTheme();
  return (
    <AppCard style={styles.emptyCard}>
      <View style={[styles.emptyIcon, { backgroundColor: colors.accentSoft }]}>
        <AppIcon name={query ? 'search' : 'book'} size={Space.lg + Space.sm} color={colors.accent} />
      </View>
      <AppText variant="headline" style={{ textAlign: 'center' }}>
        {query ? `No books match “${query}”` : 'This shelf is quiet'}
      </AppText>
      <AppText variant="small" color="inkMuted" style={{ textAlign: 'center' }}>
        {query ? 'Try a different title or author.' : 'Add a PDF or EPUB to start your shelf.'}
      </AppText>
      <AppButton label={query ? 'Clear search' : 'Add a book'} variant="secondary" onPress={onClearOrAdd} />
    </AppCard>
  );
}
