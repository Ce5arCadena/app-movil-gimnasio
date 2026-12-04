import type { ReactNode } from 'react';
import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { useScaledSize, useThemeColor } from '@/shared/theme';

import { GymPattern } from './GymPattern';

const BASE_HEIGHT = 330;
const WAVE_HEIGHT = 94;
const WAVE_VIEW_WIDTH = 390;
const WAVE_PATH = 'M0 26 C70 64 130 82 200 60 C270 38 320 -8 390 0 V94 H0 Z';
const PATTERN_ID = 'gym-pattern-wave-header';
const PATTERN_OPACITY = 0.42;

export type WaveHeaderProps = {
  children?: ReactNode;
};

// Cabecera de acceso: fondo accent-800, patrón de gimnasio y una onda hacia el color de la superficie.
export function WaveHeader({ children }: WaveHeaderProps) {
  const scaled = useScaledSize();
  const background = useThemeColor('accent-800');
  const surface = useThemeColor('surface');

  return (
    <View style={{ height: scaled(BASE_HEIGHT), backgroundColor: background, overflow: 'hidden' }}>
      <GymPattern id={PATTERN_ID} opacity={PATTERN_OPACITY} />
      <Svg
        width="100%"
        height={WAVE_HEIGHT}
        viewBox={`0 0 ${WAVE_VIEW_WIDTH} ${WAVE_HEIGHT}`}
        preserveAspectRatio="none"
        style={{ position: 'absolute', left: 0, right: 0, bottom: 0 }}
      >
        <Path d={WAVE_PATH} fill={surface} />
      </Svg>
      {children}
    </View>
  );
}
