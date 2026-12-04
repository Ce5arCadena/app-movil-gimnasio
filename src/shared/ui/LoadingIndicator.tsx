import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { useMotion } from '../theme';
import { stateLayoutClass, type StateLayout } from './state-layout';

const LOADING_LABEL = 'Cargando';
const DOT_STAGGER_MS = [0, 200, 400];
const BREATH_DURATION_MS = 600;
const MIN_OPACITY = 0.35;
const MIN_SCALE = 0.75;
const DOT_SIZE = 8;

export type LoadingTone = 'default' | 'onAccent';

// "onAccent" es para fondos accent-800, donde el punto de color de foco casi no se ve.
const dotClass: Record<LoadingTone, string> = {
  default: 'bg-focus',
  onAccent: 'bg-accent-50',
};

type DotProps = {
  delay: number;
  tone: LoadingTone;
};

function Dot({ delay, tone }: DotProps) {
  const { reduce } = useMotion();
  // Con "reducir movimiento" el punto queda quieto y a plena intensidad.
  const breath = useSharedValue(reduce ? 1 : 0);
  const style = useAnimatedStyle(() => ({
    opacity: MIN_OPACITY + breath.value * (1 - MIN_OPACITY),
    transform: [{ scale: MIN_SCALE + breath.value * (1 - MIN_SCALE) }],
  }));

  // Es un efecto porque arranca una animación continua; no deriva ningún dato.
  useEffect(() => {
    if (reduce) {
      cancelAnimation(breath);
      breath.set(1);
      return;
    }
    // Si antes estaba quieto a plena intensidad, la respiración empieza desde cero.
    breath.set(0);
    breath.set(
      withDelay(delay, withRepeat(withTiming(1, { duration: BREATH_DURATION_MS }), -1, true)),
    );
  }, [reduce, delay, breath]);

  return (
    <Animated.View
      className={`rounded-full ${dotClass[tone]}`}
      style={[{ width: DOT_SIZE, height: DOT_SIZE }, style]}
    />
  );
}

export type LoadingIndicatorProps = {
  layout?: StateLayout;
  tone?: LoadingTone;
  // Lo que se anuncia al lector de pantalla.
  label?: string;
};

export function LoadingIndicator({
  layout = 'screen',
  tone = 'default',
  label = LOADING_LABEL,
}: LoadingIndicatorProps) {
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      className={stateLayoutClass[layout]}
    >
      <View className="flex-row gap-sm">
        {DOT_STAGGER_MS.map((delay) => (
          <Dot key={delay} delay={delay} tone={tone} />
        ))}
      </View>
    </View>
  );
}
