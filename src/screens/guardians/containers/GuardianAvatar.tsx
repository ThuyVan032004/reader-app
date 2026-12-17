import LottieView from 'lottie-react-native';
import { useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';

import { useTheme } from '@/hooks';

import { guardianLottie } from '../mocks';

export interface GuardianAvatarProps {
  id: string;
  size?: number;
  paused?: boolean;
  style?: object;
}

export function GuardianAvatar({ id, size = 96, paused = false, style }: GuardianAvatarProps) {
  const colors = useTheme();
  const reducedMotion = useReducedMotion();
  const animation = useRef<LottieView>(null);
  const still = paused || reducedMotion;
  // Ids come from the catalog rows, so an unknown guardian has no loop to play.
  const source = guardianLottie(id);

  useEffect(() => {
    if (still) {
      animation.current?.reset();
      return;
    }
    animation.current?.play();
  }, [still]);

  if (!source) return null;

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      pointerEvents="none"
      style={[{ width: size, height: size }, style]}
    >
      <LottieView
        ref={animation}
        autoPlay={!still}
        loop
        source={source}
        colorFilters={[{ keypath: 'Shadow', color: colors.shadow }]}
        style={styles.fill}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
});
