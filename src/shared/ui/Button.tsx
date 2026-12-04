import { ActivityIndicator, Pressable, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';

import {
  sizes,
  space,
  useElevations,
  useMotion,
  useScaledSize,
  useThemeColor,
  useThemeRole,
  type ColorToken,
} from '../theme';
import { Icon, type IconName } from './icons';
import { Text } from './Text';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'danger-solid';
export type ButtonSize = 'md' | 'sm';

type VariantStyle = { container: string; label: ColorToken; isRaised: boolean };

const variantStyles: Record<ButtonVariant, VariantStyle> = {
  primary: { container: 'bg-primary', label: 'primary-ink', isRaised: true },
  secondary: {
    container: 'border-[1.5px] border-border bg-surface-2',
    label: 'link',
    isRaised: false,
  },
  ghost: { container: 'bg-transparent', label: 'link', isRaised: false },
  danger: {
    container: 'border-[1.5px] border-danger/30 bg-danger/10',
    label: 'danger',
    isRaised: false,
  },
  'danger-solid': { container: 'bg-danger', label: 'primary-ink', isRaised: true },
};

const DISABLED_OPACITY = 0.45;
// El brillo superior es un velo blanco al 20 % sobre el color del botón.
const HIGHLIGHT_OPACITY = 0.2;
// Al presionar el botón baja 1 pt (escala 0.97 => 0.03 * 30 ≈ 1).
const PRESS_DROP_PER_SCALE = 30;
const BUTTON_ICON_STROKE_WIDTH = 1.9;

export type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconName;
  // Envío en curso: muestra el spinner, deshabilita el botón y evita el doble toque.
  isLoading?: boolean;
  loadingLabel?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  accessibilityHint?: string;
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  isLoading = false,
  loadingLabel,
  disabled = false,
  fullWidth = true,
  accessibilityHint,
}: ButtonProps) {
  const style = variantStyles[variant];
  const isOff = disabled || isLoading;
  const shownLabel = isLoading ? (loadingLabel ?? label) : label;

  const elevations = useElevations();
  const motion = useMotion();
  const scaled = useScaledSize();
  const labelColor = useThemeColor(style.label);
  const highlightColor = useThemeRole('onAccentFixed');

  const pressScale = useSharedValue(1);
  const pressStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: pressScale.value },
      { translateY: (1 - pressScale.value) * PRESS_DROP_PER_SCALE },
    ],
  }));

  const isSmall = size === 'sm';
  const minHeight = isSmall
    ? Math.max(scaled(sizes.buttonSmallHeight), space.touch)
    : scaled(sizes.buttonHeight);
  const radiusClass = isSmall ? 'rounded-field' : 'rounded-button';
  const raisedClass = style.isRaised ? 'border-b-2 border-accent-800/70' : '';
  const shadow = style.isRaised && !isOff ? elevations.button : null;
  const opacity = disabled && !isLoading ? DISABLED_OPACITY : 1;

  return (
    <Animated.View
      style={[pressStyle, shadow, { alignSelf: fullWidth ? 'stretch' : 'flex-start', opacity }]}
    >
      <Pressable
        onPress={onPress}
        disabled={isOff}
        onPressIn={() => {
          pressScale.set(motion.press(true));
        }}
        onPressOut={() => {
          pressScale.set(motion.press(false));
        }}
        accessibilityRole="button"
        accessibilityLabel={shownLabel}
        accessibilityHint={accessibilityHint}
        accessibilityState={{ disabled: isOff, busy: isLoading }}
        className={`flex-row items-center justify-center gap-sm overflow-hidden px-lg ${radiusClass} ${style.container} ${raisedClass}`}
        style={{ minHeight }}
      >
        {style.isRaised ? (
          <View
            pointerEvents="none"
            className="absolute left-0 right-0 top-0 h-px"
            style={{ backgroundColor: highlightColor, opacity: HIGHLIGHT_OPACITY }}
          />
        ) : null}
        {isLoading ? <ActivityIndicator size="small" color={labelColor} /> : null}
        {!isLoading && icon ? (
          <Icon
            name={icon}
            size={scaled(sizes.iconLg)}
            color={style.label}
            strokeWidth={BUTTON_ICON_STROKE_WIDTH}
          />
        ) : null}
        <Text role="button" color={style.label}>
          {shownLabel}
        </Text>
      </Pressable>
    </Animated.View>
  );
}
