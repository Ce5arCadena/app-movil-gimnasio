import { View } from 'react-native';

import type { ThemeColorName } from '@/shared/theme';
import { Text } from '@/shared/ui';

import { splitDaysText } from '../describe-days';

// Tamaño menor para el texto que no trae número (por ejemplo "Vence hoy").
const FALLBACK_FONT_SIZE = 40;
const FALLBACK_LINE_HEIGHT = 50;

export type PassDaysProps = {
  text: string;
  strongColor: ThemeColorName;
  digitsColor: ThemeColorName;
};

// El texto de días lo escribe el servidor: aquí solo se parte para leerse en orden,
// la frase ("Te quedan"), la cifra grande y su unidad ("días") en la misma línea.
export function PassDays({ text, strongColor, digitsColor }: PassDaysProps) {
  const parts = splitDaysText(text);

  if (parts === null) {
    return (
      <Text
        role="display"
        color={strongColor}
        style={{ fontSize: FALLBACK_FONT_SIZE, lineHeight: FALLBACK_LINE_HEIGHT }}
      >
        {text}
      </Text>
    );
  }

  return (
    <View>
      {parts.before === '' ? null : (
        <Text role="label" color={strongColor}>
          {parts.before}
        </Text>
      )}
      <View className="flex-row items-baseline gap-sm">
        <Text role="display" tabular color={digitsColor}>
          {parts.count}
        </Text>
        {parts.after === '' ? null : (
          <Text role="cardTitle" color={strongColor}>
            {parts.after}
          </Text>
        )}
      </View>
    </View>
  );
}
