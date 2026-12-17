import { StyleSheet, View } from 'react-native';

import { Opacity, Radius, Space } from '@/constants';
import type { Book } from '../types';
import { resolveCoverTheme } from '../shelf.helper';
import { styles } from './styles';

export interface MotifProps {
  book: Book;
}

const SUN = {
  discSize: 160,
  ringSize: 220,
  centerTop: 90,
  centerRight: 24,
};

const ARCH = {
  outerWidth: 200,
  outerHeight: 260,
  innerWidth: 120,
  innerHeight: 180,
  centerRight: 60,
  bottom: -Space.huge,
};

const LINES = {
  widths: [88, 76, 64, 52, 40],
};

const ORBIT = {
  outerSize: 200,
  innerSize: 120,
  dotSize: 10,
  centerTop: 130,
  centerRight: 24,
};

export function Motif({ book }: MotifProps) {
  const { motif, accent } = resolveCoverTheme(book.coverTheme);

  if (motif === 'sun') {
    return (
      <View style={styles.motif}>
        <View
          style={[
            styles.sunDisc,
            {
              width: SUN.discSize,
              height: SUN.discSize,
              borderRadius: Radius.full,
              backgroundColor: accent,
              top: SUN.centerTop - SUN.discSize / 2,
              right: SUN.centerRight - SUN.discSize / 2,
              opacity: Opacity.pressedSoft,
            },
          ]}
        />
        <View
          style={[
            styles.sunRing,
            {
              width: SUN.ringSize,
              height: SUN.ringSize,
              borderRadius: Radius.full,
              borderColor: accent,
              top: SUN.centerTop - SUN.ringSize / 2,
              right: SUN.centerRight - SUN.ringSize / 2,
              opacity: Opacity.pressedSoft,
            },
          ]}
        />
      </View>
    );
  }

  if (motif === 'arch') {
    return (
      <View style={styles.motif}>
        <View
          style={[
            styles.arch,
            {
              width: ARCH.outerWidth,
              height: ARCH.outerHeight,
              borderColor: accent,
              borderTopLeftRadius: Radius.full,
              borderTopRightRadius: Radius.full,
              right: ARCH.centerRight - ARCH.outerWidth / 2,
              bottom: ARCH.bottom,
              opacity: Opacity.disabled,
            },
          ]}
        />
        <View
          style={[
            styles.arch,
            {
              width: ARCH.innerWidth,
              height: ARCH.innerHeight,
              borderColor: accent,
              borderTopLeftRadius: Radius.full,
              borderTopRightRadius: Radius.full,
              right: ARCH.centerRight - ARCH.innerWidth / 2,
              bottom: ARCH.bottom,
              opacity: Opacity.disabled / 2,
            },
          ]}
        />
      </View>
    );
  }

  if (motif === 'lines') {
    return (
      <View style={[styles.motif, styles.lineStack]}>
        {LINES.widths.map((width) => (
          <View
            key={width}
            style={{
              height: StyleSheet.hairlineWidth,
              width: `${width}%`,
              backgroundColor: accent,
              opacity: Opacity.disabled,
            }}
          />
        ))}
      </View>
    );
  }

  return (
    <View style={styles.motif}>
      <View
        style={[
          styles.orbit,
          {
            width: ORBIT.outerSize,
            height: ORBIT.outerSize,
            borderRadius: Radius.full,
            borderColor: accent,
            top: ORBIT.centerTop - ORBIT.outerSize / 2,
            right: ORBIT.centerRight - ORBIT.outerSize / 2,
            opacity: Opacity.disabled * Opacity.muted,
          },
        ]}
      />
      <View
        style={[
          styles.orbit,
          {
            width: ORBIT.innerSize,
            height: ORBIT.innerSize,
            borderRadius: Radius.full,
            borderColor: accent,
            top: ORBIT.centerTop - ORBIT.innerSize / 2,
            right: ORBIT.centerRight - ORBIT.innerSize / 2,
            opacity: Opacity.disabled / 2,
          },
        ]}
      />
      <View
        style={[
          styles.orbitDot,
          {
            width: ORBIT.dotSize,
            height: ORBIT.dotSize,
            borderRadius: Radius.full,
            backgroundColor: accent,
            top: ORBIT.centerTop - ORBIT.dotSize / 2,
            right: ORBIT.centerRight - ORBIT.dotSize / 2,
          },
        ]}
      />
    </View>
  );
}
