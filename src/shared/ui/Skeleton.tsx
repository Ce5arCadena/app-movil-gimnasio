import { useEffect } from 'react';
import { View, type DimensionValue } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { radius as radiusTokens, useMotion, useThemeColor } from '../theme';

const SHIMMER_DURATION_MS = 1600;
const SHIMMER_WIDTH = 160;
// Brillo: la superficie al 70 % en el centro y transparente en los bordes (0xB3 = 70 % de 255).
const SHIMMER_CENTER_ALPHA = 'B3';
const SHIMMER_EDGE_ALPHA = '00';
const DEFAULT_HEIGHT = 16;

export type SkeletonProps = {
  width?: DimensionValue;
  height?: number;
  radius?: number;
};

// Bloque de relleno mientras llega un dato. Decorativo: se oculta a los lectores de pantalla.
export function Skeleton({
  width = '100%',
  height = DEFAULT_HEIGHT,
  radius = radiusTokens.sm,
}: SkeletonProps) {
  const { reduce } = useMotion();
  const surface = useThemeColor('surface');

  const progress = useSharedValue(0);
  const containerWidth = useSharedValue(0);
  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: interpolate(progress.value, [0, 1], [-SHIMMER_WIDTH, containerWidth.value]) },
    ],
  }));

  // Es un efecto porque arranca una animación continua; no deriva ningún dato.
  useEffect(() => {
    if (reduce) {
      return;
    }
    progress.set(
      withRepeat(withTiming(1, { duration: SHIMMER_DURATION_MS, easing: Easing.linear }), -1),
    );
  }, [reduce, progress]);

  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      onLayout={(event) => containerWidth.set(event.nativeEvent.layout.width)}
      className="overflow-hidden bg-surface-2"
      style={{ width, height, borderRadius: radius }}
    >
      {reduce ? null : (
        <Animated.View
          pointerEvents="none"
          className="absolute bottom-0 top-0"
          style={[{ width: SHIMMER_WIDTH }, shimmerStyle]}
        >
          <LinearGradient
            colors={[
              `${surface}${SHIMMER_EDGE_ALPHA}`,
              `${surface}${SHIMMER_CENTER_ALPHA}`,
              `${surface}${SHIMMER_EDGE_ALPHA}`,
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{ flex: 1 }}
          />
        </Animated.View>
      )}
    </View>
  );
}
