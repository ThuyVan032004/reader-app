import { Borders, Radius } from '@/constants';
import { useTheme } from '@/hooks';
import { getUsernameFirstLetters } from '@/utils/user';
import { View } from 'react-native';
import { AppText } from '../texts';

export interface AppAvatarProps {
  name: string;
  size?: number;
}

export function AppAvatar({ name, size = 40 }: AppAvatarProps) {
  const colors = useTheme();

  return (
    <View
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: Borders.thin,
        width: size,
        height: size,
        borderRadius: Radius.full,
        backgroundColor: colors.accentSoft,
        borderColor: colors.border,
      }}
    >
      <AppText variant="smallStrong" style={{ color: colors.accent, fontSize: size * 0.34 }}>
        {getUsernameFirstLetters(name)}
      </AppText>
    </View>
  );
}
