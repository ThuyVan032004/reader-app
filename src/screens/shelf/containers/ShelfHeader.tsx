import { View } from 'react-native';
import { AppAvatar, AppPressable, AppText } from '@/components';
import { Space } from '@/constants';
import { formatLongDate, greet } from '../shelf.helper';
import { styles } from './styles';

export type ShelfHeaderProps = {
  displayName: string;
  onOpenAccount: () => void;
};

export function ShelfHeader({ displayName, onOpenAccount }: ShelfHeaderProps) {
  const firstName = displayName.split(' ')[0] || 'Reader';
  return (
    <View style={styles.header}>
      <View style={styles.headerCopy}>
        <AppText variant="label" color="inkMuted">
          {formatLongDate()}
        </AppText>
        <AppText variant="display" numberOfLines={2}>
          {greet()}, {firstName}.
        </AppText>
      </View>
      <AppPressable accessibilityLabel="Open account menu" onPress={onOpenAccount}>
        <AppAvatar name={displayName} size={Space.xl + Space.lg} />
      </AppPressable>
    </View>
  );
}
