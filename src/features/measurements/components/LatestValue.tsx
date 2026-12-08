import { View } from 'react-native';

import { Text } from '@/shared/ui';

import { LAST_RECORD_LABEL, NO_VALUE_TEXT } from '../messages';

export type LatestValueProps = {
  // Valor ya formateado ("74,5") y fecha legible del último registro; null si no hay ninguno.
  value: string | null;
  unit: string;
  date: string | null;
};

// La cifra que manda en la tarjeta: último valor de la medida elegida, con su unidad y su fecha.
export function LatestValue({ value, unit, date }: LatestValueProps) {
  return (
    <View className="flex-row flex-wrap items-end justify-between gap-sm">
      <View className="flex-row items-baseline gap-xs">
        <Text role="metric" tabular>
          {value ?? NO_VALUE_TEXT}
        </Text>
        {value === null ? null : (
          <Text role="body" color="ink-soft">
            {unit}
          </Text>
        )}
      </View>
      {date === null ? null : (
        <View className="items-end pb-xs">
          <Text role="caption" color="ink-soft">
            {LAST_RECORD_LABEL}
          </Text>
          <Text role="label" tabular>
            {date}
          </Text>
        </View>
      )}
    </View>
  );
}
