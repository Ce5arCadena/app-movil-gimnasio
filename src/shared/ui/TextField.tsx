import { useEffect, useState, type ReactNode, type Ref } from 'react';
import {
  TextInput,
  View,
  type TextInputFocusEvent,
  type TextInputInstance,
  type TextInputProps,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import {
  getMaxFontSizeMultiplier,
  radius,
  space,
  sizes,
  typeRole,
  useMotion,
  useScaledSize,
  useThemeColor,
  type ThemeColorName,
} from '../theme';
import { ErrorMessage } from './ErrorMessage';
import { Icon, type IconName } from './icons';
import { Text } from './Text';

const RING_WIDTH = 4;
const SHAKE_DISTANCE = 4;
const SHAKE_STEP_MS = 50;

function getRingClass(isFocused: boolean, hasError: boolean): string {
  if (!isFocused) {
    return 'border-transparent';
  }
  return hasError ? 'border-danger/20' : 'border-focus/20';
}

function getBorderClass(isFocused: boolean, hasError: boolean): string {
  if (hasError) {
    return 'border-danger';
  }
  return isFocused ? 'border-focus' : 'border-border';
}

function getIconColor(isFocused: boolean, hasError: boolean): ThemeColorName {
  if (hasError) {
    return 'danger';
  }
  return isFocused ? 'focus' : 'ink-faint';
}

export type TextFieldProps = Omit<
  TextInputProps,
  'style' | 'placeholderTextColor' | 'editable' | 'multiline'
> & {
  label: string;
  icon: IconName;
  error?: string;
  hint?: string;
  // Texto fijo al final de la caja, por ejemplo "kg".
  unit?: string;
  // Control al final de la caja, por ejemplo el de mostrar la contraseña.
  trailing?: ReactNode;
  disabled?: boolean;
  // Para pasar el foco a este campo desde el teclado.
  ref?: Ref<TextInputInstance>;
};

export function TextField({
  label,
  icon,
  error,
  hint,
  unit,
  trailing,
  disabled = false,
  onFocus,
  onBlur,
  ...inputProps
}: TextFieldProps) {
  const [isFocused, setIsFocused] = useState(false);
  const hasError = error !== undefined && error !== '';
  const { reduce } = useMotion();
  const scaled = useScaledSize();
  const placeholderColor = useThemeColor('ink-faint');

  const shake = useSharedValue(0);
  const shakeStyle = useAnimatedStyle(() => ({ transform: [{ translateX: shake.value }] }));

  // Es un efecto y no un dato derivado: la sacudida es una animación que se dispara una sola vez
  // al pasar de "sin error" a "con error"; mientras el error siga visible no se repite.
  useEffect(() => {
    if (!hasError || reduce) {
      return;
    }
    shake.set(
      withSequence(
        withTiming(-SHAKE_DISTANCE, { duration: SHAKE_STEP_MS }),
        withTiming(SHAKE_DISTANCE, { duration: SHAKE_STEP_MS }),
        withTiming(0, { duration: SHAKE_STEP_MS }),
      ),
    );
  }, [hasError, reduce, shake]);

  function handleFocus(event: TextInputFocusEvent) {
    setIsFocused(true);
    onFocus?.(event);
  }

  function handleBlur(event: TextInputFocusEvent) {
    setIsFocused(false);
    onBlur?.(event);
  }

  const backgroundClass = disabled ? 'bg-surface-2 opacity-60' : 'bg-surface';

  return (
    <View className="gap-xs">
      <Text role="label" color="ink-soft">
        {label}
      </Text>
      <Animated.View
        className={getRingClass(isFocused, hasError)}
        style={[
          shakeStyle,
          { borderRadius: radius.field + RING_WIDTH, borderWidth: RING_WIDTH, margin: -RING_WIDTH },
        ]}
      >
        <View
          className={`flex-row items-center gap-sm rounded-field border-[1.5px] pl-md pr-xs ${getBorderClass(isFocused, hasError)} ${backgroundClass}`}
          style={{ minHeight: scaled(sizes.fieldMinHeight) }}
        >
          <Icon name={icon} size={scaled(sizes.iconLg)} color={getIconColor(isFocused, hasError)} />
          <TextInput
            {...inputProps}
            editable={!disabled}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholderTextColor={placeholderColor}
            accessibilityLabel={label}
            accessibilityState={{ disabled }}
            aria-invalid={hasError}
            maxFontSizeMultiplier={getMaxFontSizeMultiplier('input')}
            className="flex-1 self-stretch py-0 text-ink"
            style={[typeRole.input, { textAlignVertical: 'center' }]}
          />
          {unit ? (
            <Text role="bodySm" color="ink-soft" style={{ paddingHorizontal: space.sm }}>
              {unit}
            </Text>
          ) : null}
          {trailing}
        </View>
      </Animated.View>
      {hasError ? <ErrorMessage message={error} /> : null}
      {!hasError && hint ? (
        <Text role="label" color="ink-soft">
          {hint}
        </Text>
      ) : null}
    </View>
  );
}
