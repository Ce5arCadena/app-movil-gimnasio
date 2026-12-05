import { View } from 'react-native';

import type { ThemeColorName } from '@/shared/theme';
import { Text } from '@/shared/ui';

import { type CalendarCell, describeCalendarDay } from '../attendance-month';

type DayLook = {
  box: string;
  text: ThemeColorName;
  isBold: boolean;
};

// Asistido: relleno. Hoy: anillo. Futuro: atenuado. Si coinciden, el relleno manda sobre el color.
function getDayLook(cell: NonNullable<CalendarCell>): DayLook {
  const ring = cell.isToday ? 'border-2 border-focus' : '';

  if (cell.isAttended) {
    return { box: `bg-primary ${ring}`, text: 'primary-ink', isBold: true };
  }
  if (cell.isToday) {
    return { box: ring, text: 'link', isBold: true };
  }
  if (cell.isFuture) {
    return { box: '', text: 'ink-faint', isBold: false };
  }
  return { box: '', text: 'ink', isBold: false };
}

export type CalendarDayProps = {
  cell: CalendarCell;
  // Mes y año en texto ("noviembre 2026"), para el lector de pantalla.
  monthLabel: string;
};

// Un hueco solo ocupa su lugar en la semana. Cada celda es cuadrada y se adapta al ancho disponible.
export function CalendarDay({ cell, monthLabel }: CalendarDayProps) {
  if (cell === null) {
    return <View className="aspect-square flex-1" />;
  }

  const look = getDayLook(cell);

  return (
    <View className="aspect-square flex-1 p-px">
      <View
        accessible
        accessibilityLabel={describeCalendarDay(cell, monthLabel)}
        accessibilityState={{ selected: cell.isAttended }}
        className={`flex-1 items-center justify-center rounded-md ${look.box}`}
      >
        <Text
          role="bodySm"
          color={look.text}
          tabular
          className={look.isBold ? 'font-sans-semibold' : ''}
        >
          {cell.day}
        </Text>
      </View>
    </View>
  );
}
