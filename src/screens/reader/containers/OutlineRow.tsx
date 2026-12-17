import { View } from 'react-native';

import { AppPressable, AppText } from '@/components';
import { ReaderLayout, ReaderType } from '@/constants';
import { useTheme } from '@/hooks';

import { styles } from './styles';

export interface OutlineRowProps {
  title: string;
  current: boolean;
  nested?: boolean;
  expanded?: boolean;
  onPress: () => void;
}

export function OutlineRow({ title, current, nested, expanded, onPress }: OutlineRowProps) {
  const colors = useTheme();

  return (
    <AppPressable
      accessibilityState={{ selected: current, expanded }}
      onPress={onPress}
      style={[styles.outlineRow, nested && styles.outlineRowNested]}
    >
      <View
        style={[
          styles.outlineDash,
          {
            backgroundColor: colors.accent,
            opacity: current ? 1 : ReaderLayout.outlineDashMutedOpacity,
          },
        ]}
      />
      <AppText
        style={[
          current ? ReaderType.outlineRowActive : ReaderType.outlineRow,
          { color: current ? colors.accent : colors.inkSoft },
        ]}
        numberOfLines={1}
      >
        {title}
      </AppText>
    </AppPressable>
  );
}
