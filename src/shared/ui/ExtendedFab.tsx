import { useEffect } from 'react';
import { Pressable } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { radius, sizes, TAB_CLEARANCE, useElevations, useMotion, useScaledSize } from '../theme';
import { Icon, type IconName } from './icons';
import { SCREEN_PADDING_X } from './Screen';
import { Text } from './Text';

const FAB_ICON_STROKE_WIDTH = 2.2;
// El texto cabe en el ancho fijo del botón: con letra muy grande no debe crecer más.
const LABEL_MAX_FONT_SIZE_MULTIPLIER = 1.2;

export type ExtendedFabProps = {
  // Texto del botón; también es lo que anuncia el lector de pantalla.
  label: string;
  icon: IconName;
  // Reduce el botón a un cuadrado con solo el ícono (por ejemplo, al bajar por una lista).
  isCompact: boolean;
  onPress: () => void;
};

// Botón de acción principal que flota a la derecha, sobre la barra de pestañas. Pensado para
// textos cortos (el ancho extendido es fijo). Quien lo usa lo coloca en una vista que ocupe toda
// la pantalla, igual que ShieldFab.
export function ExtendedFab({ label, icon, isCompact, onPress }: ExtendedFabProps) {
  const elevations = useElevations();
  const motion = useMotion();
  const { timing } = motion;
  const scaled = useScaledSize();
  const { bottom: bottomInset } = useSafeAreaInsets();

  const height = scaled(sizes.extendedFabHeight);
  const expandedWidth = scaled(sizes.extendedFabWidth);
  const width = useSharedValue(isCompact ? height : expandedWidth);
  const pressScale = useSharedValue(1);

  // Es un efecto porque lanza una animación; no deriva ningún dato.
  useEffect(() => {
    width.set(timing(isCompact ? height : expandedWidth));
  }, [isCompact, height, expandedWidth, width, timing]);

  const widthStyle = useAnimatedStyle(() => ({ width: width.value }));
  const pressStyle = useAnimatedStyle(() => ({ transform: [{ scale: pressScale.value }] }));

  return (
    <Animated.View
      entering={motion.pop()}
      exiting={motion.exit}
      style={[
        {
          position: 'absolute',
          right: SCREEN_PADDING_X,
          bottom: scaled(TAB_CLEARANCE) + bottomInset,
          height,
        },
        widthStyle,
      ]}
    >
      {/* La escala del toque va en otra vista: la de arriba ya anima su transform al entrar. */}
      <Animated.View
        className="flex-1 bg-primary"
        style={[{ borderRadius: radius.button }, elevations.button, pressStyle]}
      >
        <Pressable
          onPress={onPress}
          onPressIn={() => {
            pressScale.set(motion.press(true));
          }}
          onPressOut={() => {
            pressScale.set(motion.press(false));
          }}
          accessibilityRole="button"
          accessibilityLabel={label}
          className="flex-1 flex-row items-center justify-center gap-sm overflow-hidden px-md"
          style={{ borderRadius: radius.button }}
        >
          <Icon
            name={icon}
            size={scaled(sizes.icon)}
            color="primary-ink"
            strokeWidth={FAB_ICON_STROKE_WIDTH}
          />
          {isCompact ? null : (
            <Text
              role="button"
              color="primary-ink"
              numberOfLines={1}
              maxFontSizeMultiplier={LABEL_MAX_FONT_SIZE_MULTIPLIER}
            >
              {label}
            </Text>
          )}
        </Pressable>
      </Animated.View>
    </Animated.View>
  );
}
