import { Text, View } from 'react-native';

import { type CalendarCell, describeCalendarDay } from '../attendance-month';

export type CalendarDayProps = {
  cell: CalendarCell;
};

// Un día asistido va relleno; hoy lleva borde. Un hueco solo ocupa su lugar en la semana.
export function CalendarDay({ cell }: CalendarDayProps) {
  if (cell === null) {
    return <View className="flex-1" />;
  }

  const background = cell.isAttended ? 'bg-primary' : '';
  const border = cell.isToday ? 'border border-primary' : '';
  const textColor = cell.isAttended ? 'text-primary-ink' : 'text-ink';

  return (
    <View
      accessible
      accessibilityLabel={describeCalendarDay(cell)}
      accessibilityState={{ selected: cell.isAttended }}
      className={`h-touch flex-1 items-center justify-center rounded-full ${background} ${border}`}
    >
      <Text className={`font-sans text-sm ${textColor}`}>{cell.day}</Text>
    </View>
  );
}
