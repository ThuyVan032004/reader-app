import { View } from 'react-native';

import { ImportOptionItem } from './ImportOptionItem';
import type { ImportOptionItemProps } from './ImportOptionItem';
import { styles } from './styles';

export function ImportOptionList({ options }: { options: ImportOptionItemProps[] }) {
  return (
    <View style={styles.importOptions}>
      {options.map((option) => (
        <ImportOptionItem key={option.title} {...option} />
      ))}
    </View>
  );
}
