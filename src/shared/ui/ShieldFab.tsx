import { ActivityIndicator, Pressable, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

import {
  sizes,
  space,
  TAB_CLEARANCE,
  useElevations,
  useMotion,
  useScaledSize,
  useThemeColor,
  useThemeRole,
} from '../theme';
import { Icon, type IconName } from './icons';
import { Text } from './Text';

// Escudo dibujado en una cuadrícula de 66 x 74 (las medidas base del botón).
const SHIELD_PATH = 'M33 4 L60 13.5 V35 C60 52.5 48.5 64.5 33 70.5 C17.5 64.5 6 52.5 6 35 V13.5 Z';
const SHIELD_HIGHLIGHT_PATH = 'M33 9.5 L55 17.2 V35 C55 49.5 45.5 59.5 33 64.8';
// El mismo color del relleno en el trazo redondea las esquinas del escudo.
const SHIELD_OUTLINE_WIDTH = 6;
const HIGHLIGHT_WIDTH = 1.5;
const HIGHLIGHT_OPACITY = 0.22;
const FAB_ICON_SIZE = 24;
const FAB_ICON_STROKE_WIDTH = 2.1;
// La palabra mide 66 pt de ancho como máximo: con texto del sistema muy grande no cabría.
const WORD_MAX_FONT_SIZE_MULTIPLIER = 1.2;
const WORD_LETTER_SPACING = 0.6;

export type ShieldFabProps = {
  // Palabra corta bajo el ícono ("Entrar", "Salir").
  word: string;
  icon: IconName;
  // Lo que anuncia el lector de pantalla.
  accessibilityLabel: string;
  onPress: () => void;
  // Envío en curso: cambia el ícono por un indicador y no admite otro toque.
  isLoading?: boolean;
};

// Botón de acción principal que flota a la derecha, justo encima de la barra de pestañas.
// Quien lo usa lo coloca en una vista que ocupe toda la pantalla.
export function ShieldFab({
  word,
  icon,
  accessibilityLabel,
  onPress,
  isLoading = false,
}: ShieldFabProps) {
  const elevations = useElevations();
  const motion = useMotion();
  const scaled = useScaledSize();
  const { bottom: bottomInset } = useSafeAreaInsets();
  const fill = useThemeColor('primary');
  const inkColor = useThemeColor('primary-ink');
  const highlightColor = useThemeRole('onAccentFixed');

  const pressScale = useSharedValue(1);
  const pressStyle = useAnimatedStyle(() => ({ transform: [{ scale: pressScale.value }] }));

  const width = scaled(sizes.fabWidth);
  const height = scaled(sizes.fabHeight);

  return (
    <Animated.View
      entering={motion.pop()}
      exiting={motion.exit}
      style={{
        position: 'absolute',
        right: space.md,
        bottom: scaled(TAB_CLEARANCE) + bottomInset,
        width,
        height,
      }}
    >
      {/* La escala del toque va en otra vista: la de arriba ya anima su transform al entrar. */}
      <Animated.View style={[{ flex: 1 }, elevations.button, pressStyle]}>
        <Pressable
          onPress={onPress}
          disabled={isLoading}
          onPressIn={() => {
            pressScale.set(motion.press(true));
          }}
          onPressOut={() => {
            pressScale.set(motion.press(false));
          }}
          accessibilityRole="button"
          accessibilityLabel={accessibilityLabel}
          accessibilityState={{ disabled: isLoading, busy: isLoading }}
          style={{ flex: 1 }}
        >
          <Svg
            width={width}
            height={height}
            viewBox={`0 0 ${sizes.fabWidth} ${sizes.fabHeight}`}
            style={{ position: 'absolute' }}
          >
            <Path
              d={SHIELD_PATH}
              fill={fill}
              stroke={fill}
              strokeWidth={SHIELD_OUTLINE_WIDTH}
              strokeLinejoin="round"
            />
            <Path
              d={SHIELD_HIGHLIGHT_PATH}
              fill="none"
              stroke={highlightColor}
              strokeOpacity={HIGHLIGHT_OPACITY}
              strokeWidth={HIGHLIGHT_WIDTH}
              strokeLinecap="round"
            />
          </Svg>
          <View className="flex-1 items-center justify-center gap-0.5 pb-sm">
            {isLoading ? (
              <ActivityIndicator size="small" color={inkColor} />
            ) : (
              <Icon
                name={icon}
                size={scaled(FAB_ICON_SIZE)}
                color="primary-ink"
                strokeWidth={FAB_ICON_STROKE_WIDTH}
              />
            )}
            <Text
              role="tab"
              color="primary-ink"
              uppercase
              numberOfLines={1}
              maxFontSizeMultiplier={WORD_MAX_FONT_SIZE_MULTIPLIER}
              style={{ letterSpacing: WORD_LETTER_SPACING }}
            >
              {word}
            </Text>
          </View>
        </Pressable>
      </Animated.View>
    </Animated.View>
  );
}
