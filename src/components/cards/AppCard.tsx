import { View, type StyleProp, type ViewStyle } from 'react-native';
import { Borders, Radius, Space } from '@/constants';
import { useTheme } from '@/hooks';

export interface AppCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export function AppCard({ children, style }: AppCardProps) {
  const colors = useTheme();
  return (
    <View
      style={[
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
          borderWidth: Borders.thin,
          borderRadius: Radius.xl,
          gap: Space.md,
          padding: Space.lg,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
