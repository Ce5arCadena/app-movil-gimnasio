import { Pressable, View } from 'react-native';

import { Text } from '@/shared/ui';

import { RANGE_OPTIONS } from '../chart-options';
import type { MeasurementRange } from '../types';

// Con el texto muy grande o en pantallas angostas la etiqueta se reduce un poco en vez de cortarse.
const MIN_LABEL_SCALE = 0.8;

export type RangeSelectorProps = {
  value: MeasurementRange;
  onChange: (range: MeasurementRange) => void;
};

// Botones de periodo de la gráfica. Es secundario: la cifra de arriba es lo que manda.
export function RangeSelector({ value, onChange }: RangeSelectorProps) {
  return (
    <View className="flex-row gap-xs">
      {RANGE_OPTIONS.map((option) => {
        const isSelected = option.value === value;
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
            className={`min-h-touch flex-1 items-center justify-center rounded-field px-xs active:scale-95 ${
              isSelected ? 'bg-primary' : 'bg-surface-2'
            }`}
          >
            <Text
              role="label"
              color={isSelected ? 'primary-ink' : 'ink-soft'}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={MIN_LABEL_SCALE}
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
