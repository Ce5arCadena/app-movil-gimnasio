import { Pressable, View } from 'react-native';

import type { ThemeColorName } from '../theme';
import { Text } from './Text';

type DayLook = {
  box: string;
  text: ThemeColorName;
  isBold: boolean;
};

// Elegido: relleno. Hoy: anillo. Después de hoy: atenuado. Si coinciden, el relleno manda sobre el color.
function getDayLook(isSelected: boolean, isToday: boolean, isDisabled: boolean): DayLook {
  const ring = isToday ? 'border-2 border-focus' : '';

  if (isSelected) {
    return { box: `bg-primary ${ring}`, text: 'primary-ink', isBold: true };
  }
  if (isToday) {
    return { box: ring, text: 'link', isBold: true };
  }
  if (isDisabled) {
    return { box: '', text: 'ink-faint', isBold: false };
  }
  return { box: '', text: 'ink', isBold: false };
}

const SELECTED_SUFFIX = 'seleccionado';
const TODAY_SUFFIX = 'hoy';

function describeDay(day: number, monthLabel: string, isSelected: boolean, isToday: boolean) {
  const parts = [`${day} de ${monthLabel}`];
  if (isSelected) parts.push(SELECTED_SUFFIX);
  if (isToday) parts.push(TODAY_SUFFIX);
  return parts.join(', ');
}

export type DatePickerDayProps = {
  // 'AAAA-MM-DD'. null es un hueco de otro mes: solo ocupa su lugar en la semana.
  date: string | null;
  selectedDate: string;
  today: string;
  // Mes y año en texto ("noviembre 2026"), para el lector de pantalla.
  monthLabel: string;
  onSelect: (date: string) => void;
};

// Cada celda es cuadrada y se adapta al ancho disponible, sin bajar del área táctil mínima.
export function DatePickerDay({
  date,
  selectedDate,
  today,
  monthLabel,
  onSelect,
}: DatePickerDayProps) {
  if (date === null) {
    return <View className="aspect-square min-h-touch flex-1" />;
  }

  const day = Number(date.slice(-2));
  const isSelected = date === selectedDate;
  const isToday = date === today;
  // 'AAAA-MM-DD' se ordena igual como texto que como fecha.
  const isDisabled = date > today;
  const look = getDayLook(isSelected, isToday, isDisabled);

  return (
    <View className="aspect-square min-h-touch flex-1 p-px">
      <Pressable
        onPress={() => onSelect(date)}
        disabled={isDisabled}
        accessibilityRole="button"
        accessibilityLabel={describeDay(day, monthLabel, isSelected, isToday)}
        accessibilityState={{ selected: isSelected, disabled: isDisabled }}
        className={`flex-1 items-center justify-center rounded-md ${look.box}`}
      >
        <Text
          role="bodySm"
          color={look.text}
          tabular
          className={look.isBold ? 'font-sans-semibold' : ''}
        >
          {day}
        </Text>
      </Pressable>
    </View>
  );
}
