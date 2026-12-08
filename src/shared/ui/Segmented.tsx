import { useEffect, useRef, useState } from 'react';
import { Pressable, View, type LayoutChangeEvent } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';

import { sizes, useMotion, useScaledSize } from '../theme';
import { Text } from './Text';

// Aire entre el borde del selector y el indicador.
const TRACK_INSET = 3;

export type SegmentedOption<T extends string> = {
  value: T;
  label: string;
};

export type SegmentedProps<T extends string> = {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  // Lo que anuncia el lector de pantalla para el grupo ("Medida").
  accessibilityLabel: string;
};

// Elige una opción entre dos y cuatro. El indicador se desliza con el mismo resorte de la barra.
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  accessibilityLabel,
}: SegmentedProps<T>) {
  const { slide } = useMotion();
  const scaled = useScaledSize();
  const [trackWidth, setTrackWidth] = useState(0);
  const indicatorX = useSharedValue(0);
  const isIndicatorPlaced = useRef(false);

  const selectedIndex = options.findIndex((option) => option.value === value);
  const optionWidth = (trackWidth - TRACK_INSET * 2) / options.length;

  // El resorte se lanza desde JS (respeta "reducir movimiento"). La primera medición se fija directo.
  useEffect(() => {
    if (optionWidth <= 0) {
      return;
    }
    const target = selectedIndex * optionWidth;
    if (isIndicatorPlaced.current) {
      indicatorX.set(slide(target));
    } else {
      indicatorX.set(target);
      isIndicatorPlaced.current = true;
    }
  }, [selectedIndex, optionWidth, indicatorX, slide]);

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: indicatorX.value }],
  }));

  function handleLayout(event: LayoutChangeEvent) {
    setTrackWidth(event.nativeEvent.layout.width);
  }

  return (
    <View
      accessibilityRole="tablist"
      accessibilityLabel={accessibilityLabel}
      onLayout={handleLayout}
      className="flex-row rounded-full bg-surface-2"
      style={{ height: scaled(sizes.segmentedHeight), padding: TRACK_INSET }}
    >
      {trackWidth > 0 ? (
        <Animated.View
          pointerEvents="none"
          className="absolute rounded-full border border-border bg-surface"
          style={[
            { top: TRACK_INSET, bottom: TRACK_INSET, left: TRACK_INSET, width: optionWidth },
            indicatorStyle,
          ]}
        />
      ) : null}
      {options.map((option) => {
        const isSelected = option.value === value;
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            accessibilityRole="tab"
            accessibilityState={{ selected: isSelected }}
            hitSlop={TRACK_INSET}
            className="flex-1 items-center justify-center"
          >
            <Text
              role="label"
              color={isSelected ? 'ink' : 'ink-soft'}
              className={isSelected ? 'font-sans-semibold' : ''}
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
